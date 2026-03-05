const path = require('path');
const fs = require('fs');
const pkg = require('./package.json');

const base = { ...pkg.build };
const serverExe = path.join(__dirname, 'server.exe');

if (fs.existsSync(serverExe)) {
  base.extraResources = [{ from: 'server.exe', to: 'server.exe' }];
}

module.exports = base;
