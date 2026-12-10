import { execFileSync } from 'node:child_process';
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

await esbuild.build(getEsbuildOptions({ isProd: true }));

const tailwindCmd = resolveBinCommand('tailwindcss', [
  '-i',
  path.join(rootDir, 'src', 'index.css'),
  '-o',
  path.join(assetsOutDir, 'app.css'),
  '--minify',
]);
execFileSync(tailwindCmd.command, tailwindCmd.args, { stdio: 'inherit' });

console.log('Build complete: dist/');
