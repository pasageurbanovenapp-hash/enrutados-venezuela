/* Lee window.__bench del prototipo por el protocolo de depuración de Chrome.
   Uso: node medir-cdp.mjs [puerto]
   Requiere Chrome abierto con --remote-debugging-port y la página ?bench=1. */
const puerto = Number(process.argv[2] || 9222);

async function lista() {
  for (let i = 0; i < 80; i++) {
    try {
      const r = await fetch(`http://127.0.0.1:${puerto}/json/list`);
      return await r.json();
    } catch {
      await new Promise((r) => setTimeout(r, 250));
    }
  }
  throw new Error('Chrome no publica el endpoint de depuración');
}

const objetivo = (await lista()).find((t) => t.type === 'page' && t.url.includes('desintegracion'));
if (!objetivo) throw new Error('No hay página del prototipo abierta');

const ws = new WebSocket(objetivo.webSocketDebuggerUrl);
await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });

let id = 0;
const pendientes = new Map();
ws.onmessage = (ev) => {
  const msg = JSON.parse(ev.data);
  if (msg.id && pendientes.has(msg.id)) {
    pendientes.get(msg.id)(msg);
    pendientes.delete(msg.id);
  }
};
const enviar = (method, params) => new Promise((res) => {
  const i = ++id;
  pendientes.set(i, res);
  ws.send(JSON.stringify({ id: i, method, params }));
});

for (let i = 0; i < 160; i++) {
  const r = await enviar('Runtime.evaluate', { expression: 'window.__bench || null', returnByValue: true });
  const valor = r.result?.result?.value;
  if (valor) {
    console.log(JSON.stringify(valor, null, 1));
    ws.close();
    process.exit(0);
  }
  await new Promise((r) => setTimeout(r, 500));
}
console.error('Sin resultado tras 80 s');
process.exit(1);
