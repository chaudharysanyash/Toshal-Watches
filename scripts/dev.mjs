import { spawn } from 'node:child_process';
import path from 'node:path';
import esbuild from 'esbuild';
import {
  assetsOutDir,
  getEsbuildOptions,
  prepareDist,
  resolveBinCommand,
  rootDir,
} from './shared.mjs';

prepareDist();

const ctx = await esbuild.context(getEsbuildOptions({ isProd: false }));
await ctx.watch();

const tailwindCmd = resolveBinCommand('tailwindcss', [
  '-i',
  path.join(rootDir, 'src', 'index.css'),
  '-o',
  path.join(assetsOutDir, 'app.css'),
  '--watch',
]);
const tailwindProc = spawn(tailwindCmd.command, tailwindCmd.args, {
  stdio: 'inherit',
});

const serverCmd = resolveBinCommand('tsx', [
  'watch',
  path.join(rootDir, 'server.ts'),
]);
const serverProc = spawn(serverCmd.command, serverCmd.args, {
  stdio: 'inherit',
});

let shuttingDown = false;
async function shutdown(signal) {
  if (shuttingDown) return;
  shuttingDown = true;
  tailwindProc.kill(signal);
  serverProc.kill(signal);
  await ctx.dispose();
  process.exit(0);
}

process.on('SIGINT', () => void shutdown('SIGINT'));
process.on('SIGTERM', () => void shutdown('SIGTERM'));

serverProc.on('exit', (code) => {
  if (!shuttingDown) {
    tailwindProc.kill('SIGTERM');
    void ctx.dispose().finally(() => process.exit(code ?? 1));
  }
});
