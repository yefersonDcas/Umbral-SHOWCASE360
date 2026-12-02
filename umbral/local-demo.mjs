import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const origin = 'http://127.0.0.1:4173';
const url = `${origin}/English.5/`;
const action = process.argv[2] || 'start';
const folder = fileURLToPath(new URL('.', import.meta.url));

async function running() {
  try {
    const response = await fetch(`${origin}/__umbral/status`,{signal:AbortSignal.timeout(800)});
    return response.ok && (await response.json()).app === 'umbral-local-demo';
  } catch { return false; }
}

try {
  if (action === 'stop') {
    if (await running()) {
      const response = await fetch(`${origin}/__umbral/stop`,{method:'POST',headers:{'X-Umbral-Local':'1'},signal:AbortSignal.timeout(2000)});
      if (!response.ok) throw new Error('No se pudo detener la muestra.');
      console.log('English.5 detenido.');
    } else console.log('La muestra ya esta cerrada.');
  } else if (action === 'start') {
    if (!(await running())) {
      const child = spawn(process.execPath,[fileURLToPath(new URL('./server.mjs',import.meta.url))],{cwd:folder,detached:true,stdio:'ignore',windowsHide:true});
      child.on('error',error => console.error(error.message)); child.unref();
      let ready = false;
      for (let attempt=0; attempt<30; attempt++) {
        if (await running()) { ready=true; break; }
        await new Promise(resolve=>setTimeout(resolve,150));
      }
      if (!ready) throw new Error('No se pudo iniciar English.5. Comprueba que el puerto 4173 este libre.');
    }
    console.log(`English.5 listo: ${url}`);
    if (!process.argv.includes('--no-browser')) {
      const browser = spawn('cmd.exe',['/c','start','',url],{stdio:'ignore',windowsHide:true});
      browser.on('error',() => console.log(`Abre esta direccion en el navegador: ${url}`)); browser.unref();
    }
  } else throw new Error('Uso: node local-demo.mjs start|stop');
} catch(error) { console.error(error.message); process.exitCode=1; }
