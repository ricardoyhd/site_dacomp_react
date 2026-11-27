// chamadas para o backend express (pasta backend-dacomp)
const API_URL = 'http://localhost:3001';

async function request(path, options) {
    try {
        return await fetch(API_URL + path, options);
    } catch {
        throw new Error('Não foi possível conectar ao servidor (' + API_URL + '). Ele está rodando?');
    }
}

// o backend manda a mensagem de erro no corpo da resposta: { message: '...' }
async function errorFrom(response) {
    const body = await response.json();
    return new Error(body.message);
}

// envia um corpo json (POST)
function postJson(path, data) {
    return request(path, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
    });
}

// GET /mural
export async function getMural() {
    const response = await request('/mural');
    if (response.status !== 200) {
        throw new Error('Erro ao buscar o mural. Status: ' + response.status);
    }
    return await response.json();
}

// POST /login
export async function login(email, password) {
    const response = await postJson('/login', { email: email, password: password });
    if (response.status !== 200) {
        throw await errorFrom(response);
    }
    return await response.json();
}

// GET /events
export async function getEvents() {
    const response = await request('/events');
    if (response.status !== 200) {
        throw new Error('Erro ao buscar os eventos. Status: ' + response.status);
    }
    return await response.json();
}

// POST /events
export async function createEvent(event) {
    const response = await postJson('/events', event);
    if (response.status !== 201) {
        throw await errorFrom(response);
    }
    return await response.json();
}

// DELETE /events/:id
export async function deleteEvent(id) {
    const response = await request('/events/' + id, { method: 'DELETE' });
    if (response.status !== 204) {
        throw new Error('Erro ao excluir o evento. Status: ' + response.status);
    }
}

// POST /complaints
export async function sendComplaint(complaint) {
    const response = await postJson('/complaints', complaint);
    if (response.status !== 201) {
        throw await errorFrom(response);
    }
}
