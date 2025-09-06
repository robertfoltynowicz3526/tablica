@echo off
npm install
npm run build:ui
node build\\electron-copy-dist.js
npx electron-builder --win --x64
pause
