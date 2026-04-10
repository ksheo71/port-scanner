const { exec } = require('child_process');
const path = require('path');

const SCRIPT_PATH = path.join(__dirname, 'scan-ports.ps1');

async function scanPorts() {
  return new Promise((resolve, reject) => {
    exec(
      `powershell -NoProfile -NonInteractive -ExecutionPolicy Bypass -File "${SCRIPT_PATH}"`,
      { windowsHide: true, encoding: 'utf8', timeout: 5000, maxBuffer: 1024 * 1024 * 5 },
      (error, stdout, stderr) => {
        if (error) return reject(error);
        if (stderr && stderr.trim()) {
          console.warn('[scanner] PowerShell stderr:', stderr.trim());
        }
        const trimmed = (stdout || '').trim();
        if (!trimmed || trimmed === 'null') return resolve([]);
        try {
          resolve(JSON.parse(trimmed));
        } catch (e) {
          resolve([]);
        }
      }
    );
  });
}

module.exports = { scanPorts };
