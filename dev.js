import { spawn } from 'child_process';

const args = process.argv.slice(2);
const cleanedArgs = [];

for (let i = 0; i < args.length; i++) {
  const arg = args[i];
  if (arg === '--host') {
    if (i + 1 < args.length && !args[i+1].startsWith('-')) {
      i++;
    }
    continue;
  }
  if (arg.startsWith('--host=')) {
    continue;
  }
  cleanedArgs.push(arg);
}

if (!cleanedArgs.includes('-p') && !cleanedArgs.some(a => a.startsWith('--port'))) {
  cleanedArgs.push('-p', '3000');
}

console.log('[Dev Wrapper] Starting Next.js dev server with args:', cleanedArgs);

const child = spawn('npx', ['next', 'dev', ...cleanedArgs], {
  stdio: 'inherit',
  shell: true
});

child.on('close', (code) => {
  process.exit(code || 0);
});
