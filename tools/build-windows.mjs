// Builds a ready-to-run Windows folder (and zip) of Nobody to Noble without Wine.
// Usage: node tools/build-windows.mjs <electron-vX-win32-x64.zip> <output-folder>
// Needs: npm install resedit (pure JavaScript), and the `zip`/`unzip` commands.
import {execSync} from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import * as ResEdit from 'resedit';

const [zipPath, outRoot] = process.argv.slice(2);
if (!zipPath || !outRoot) { console.error('usage: node tools/build-windows.mjs electron-win32-x64.zip out/'); process.exit(1); }
const repo = process.env.REPO || path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const pkg = JSON.parse(fs.readFileSync(path.join(repo, 'package.json'), 'utf8'));
const name = 'Nobody to Noble', dir = path.join(outRoot, 'Nobody to Noble');
fs.rmSync(dir, {recursive: true, force: true}); fs.mkdirSync(dir, {recursive: true});
execSync(`unzip -q "${zipPath}" -d "${dir}"`);
fs.rmSync(path.join(dir, 'resources', 'default_app.asar'), {force: true});
// the game itself goes in resources/app
const app = path.join(dir, 'resources', 'app');
fs.mkdirSync(path.join(app, 'desktop'), {recursive: true});
fs.copyFileSync(path.join(repo, 'index.html'), path.join(app, 'index.html'));
for (const f of ['main.js', 'preload.js', 'icon.png']) fs.copyFileSync(path.join(repo, 'desktop', f), path.join(app, 'desktop', f));
fs.writeFileSync(path.join(app, 'package.json'), JSON.stringify({name: pkg.name, productName: name, version: pkg.version, main: 'desktop/main.js'}, null, 1));
// rename the exe and give it our icon and file details
const exe = path.join(dir, `${name}.exe`);
fs.renameSync(path.join(dir, 'electron.exe'), exe);
const exeFile = ResEdit.NtExecutable.from(fs.readFileSync(exe), {ignoreCert: true});
const res = ResEdit.NtExecutableResource.from(exeFile);
const ico = ResEdit.Data.IconFile.from(fs.readFileSync(path.join(repo, 'desktop', 'icon.ico')));
ResEdit.Resource.IconGroupEntry.replaceIconsForResource(res.entries, 1, 1033, ico.icons.map(i => i.data));
const vi = ResEdit.Resource.VersionInfo.fromEntries(res.entries)[0];
const [a, b, c] = pkg.version.split('.').map(Number);
vi.setFileVersion(a, b, c, 0, 1033); vi.setProductVersion(a, b, c, 0, 1033);
vi.setStringValues({lang: 1033, codepage: 1200}, {FileDescription: name, ProductName: name, OriginalFilename: `${name}.exe`, InternalName: name, CompanyName: name, LegalCopyright: ''});
vi.outputToResourceEntries(res.entries);
res.outputResource(exeFile);
fs.writeFileSync(exe, Buffer.from(exeFile.generate()));
fs.writeFileSync(path.join(dir, 'HOW TO PLAY.txt'), `${name}\r\n\r\nDouble-click "${name}.exe" to play.\r\nF11 switches fullscreen. Esc opens the menu.\r\nYour save is kept on this computer automatically.\r\n`);
const zipOut = path.join(outRoot, `Nobody-to-Noble-Windows-v${pkg.version}.zip`);
fs.rmSync(zipOut, {force: true});
execSync(`cd "${outRoot}" && zip -qr -9 "${path.basename(zipOut)}" "Nobody to Noble"`);
console.log('built', exe, '\nzip', zipOut, (fs.statSync(zipOut).size / 1e6).toFixed(1) + ' MB');
