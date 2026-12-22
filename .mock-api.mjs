import http from 'node:http';

let nextId = 4;
let subscribers = [
  { id: 1, name: 'Rahul Sharma', email: 'rahul@example.com', phone: '9876543210', plan: 'Premium' },
  { id: 2, name: 'Asha Menon', email: 'asha@example.com', phone: '9123456780', plan: 'Basic' },
  { id: 3, name: 'Neel Kapoor', email: 'neel@example.com', phone: '9988776655', plan: 'Standard' },
];

function send(res, status, body) {
  res.writeHead(status, {
    'Access-Control-Allow-Origin': 'http://localhost:5173',
    'Access-Control-Allow-Methods': 'GET,POST,PUT,DELETE,OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Accept',
    'Content-Type': 'application/json',
  });
  if (body === undefined) {
    res.end();
    return;
  }
  res.end(JSON.stringify(body));
}

function readBody(req) {
  return new Promise((resolve) => {
    let raw = '';
    req.on('data', (chunk) => {
      raw += chunk;
    });
    req.on('end', () => {
      resolve(raw ? JSON.parse(raw) : {});
    });
  });
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, 'http://localhost:5000');
  if (req.method === 'OPTIONS') {
    send(res, 204);
    return;
  }

  if (req.method === 'GET' && url.pathname === '/subs') {
    const sort = url.searchParams.get('sort');
    const list = [...subscribers];
    if (sort) {
      list.sort((a, b) => String(a[sort] ?? '').localeCompare(String(b[sort] ?? ''), undefined, { numeric: true, sensitivity: 'base' }));
    }
    send(res, 200, list);
    return;
  }

  if (req.method === 'GET' && url.pathname === '/subs/search') {
    const keyword = (url.searchParams.get('keyword') || '').toLowerCase();
    const list = subscribers.filter((member) =>
      [member.name, member.email, member.plan].some((value) => String(value).toLowerCase().includes(keyword)),
    );
    send(res, 200, list);
    return;
  }

  const idMatch = url.pathname.match(/^\/subs\/(\d+)$/);
  if (req.method === 'GET' && idMatch) {
    const member = subscribers.find((item) => item.id === Number(idMatch[1]));
    if (!member) {
      send(res, 404, 'Subscriber not found.');
      return;
    }
    send(res, 200, member);
    return;
  }

  if (req.method === 'POST' && url.pathname === '/subs') {
    const body = await readBody(req);
    if (!body.name || !body.email || !body.phone || !body.plan) {
      send(res, 400, 'Invalid request.');
      return;
    }
    const created = { id: nextId, name: body.name, email: body.email, phone: body.phone, plan: body.plan };
    nextId += 1;
    subscribers.push(created);
    send(res, 201, created);
    return;
  }

  if (req.method === 'PUT' && url.pathname === '/subs') {
    const body = await readBody(req);
    const index = subscribers.findIndex((item) => item.id === Number(body.id));
    if (index === -1) {
      send(res, 404, 'Subscriber not found.');
      return;
    }
    subscribers[index] = {
      id: subscribers[index].id,
      name: body.name,
      email: body.email,
      phone: body.phone,
      plan: body.plan,
    };
    send(res, 200, subscribers[index]);
    return;
  }

  if (req.method === 'DELETE' && idMatch) {
    const index = subscribers.findIndex((item) => item.id === Number(idMatch[1]));
    if (index === -1) {
      send(res, 404, 'Subscriber not found.');
      return;
    }
    subscribers.splice(index, 1);
    send(res, 204);
    return;
  }

  send(res, 404, 'Not found.');
});

server.listen(5000, () => {
  console.log('mock subscriber api on 5000');
});
