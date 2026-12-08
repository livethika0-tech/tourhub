const { spawn } = require('child_process');
const path = require('path');

const isWin = process.platform === 'win32';
const npmCmd = isWin ? 'npm.cmd' : 'npm';

const launch = (name, args, cwd) => {
  const child = spawn(npmCmd, args, {
    cwd,
    stdio: 'pipe',
    shell: isWin,
  });

  child.stdout.on('data', (data) => {
    process.stdout.write(`[${name}] ${data}`);
  });
  child.stderr.on('data', (data) => {
    process.stderr.write(`[${name}] ${data}`);
  });
  child.on('exit', (code) => {
    console.log(`[${name}] exited with code ${code}`);
  });
  return child;
};

console.log('Starting TourHub AI full-stack development environment...');
const backend = launch('Backend', ['start'], path.join(__dirname, 'backend'));
const frontend = launch('Frontend', ['run', 'dev'], path.join(__dirname, 'frontend'));

const shutdown = () => {
  console.log('\nStopping TourHub AI servers...');
  backend.kill();
  frontend.kill();
  process.exit(0);
};

process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);
