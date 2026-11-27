import express from "express";
import cors from "cors";

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());         // libera o acesso do front (outra porta)
app.use(express.json()); // lê o corpo das requisições em json

// true se não for um texto ou se estiver vazio
function isBlank(value) {
    return typeof value !== 'string' || value.trim().length === 0;
}

// data de hoje + alguns dias, no formato AAAA-MM-DD (o locale 'sv-SE' formata assim)
function daysFromToday(days) {
    const date = new Date();
    date.setDate(date.getDate() + days);
    return date.toLocaleDateString('sv-SE');
}

// ---------- "banco de dados" em memória (volta ao estado inicial quando o servidor reinicia) ----------

// as imagens do mural ficam na pasta public do site
const muralItems = [
    { id: 1, image: '/img/gamenight.png', caption: 'GAMENIGHT: Noite arrepilante no DC!' },
    { id: 2, image: '/img/luau.png', caption: 'LUAU DA COMP: Novo evento de encerramento da SECOMP' },
    { id: 3, image: '/img/quimibyte.png', caption: 'QUIMIBYTE: Festa foi um sucesso!' },
];

let nextEventId = 4;
const events = [
    { id: 1, title: 'Reunião geral do DAComp', date: daysFromToday(3), time: '18:30', description: 'Pauta aberta, todo mundo pode participar.' },
    { id: 2, title: 'Gamenight', date: daysFromToday(7), time: '19:00', description: 'Noite de jogos no DC.' },
    { id: 3, title: 'SECOMP', date: daysFromToday(14), time: '', description: '' },
];

const complaintCategories = ['Crítica', 'Sugestão', 'Denúncia', 'Infraestrutura', 'Outro'];
const complaints = [];

// ---------- mural ----------

// GET /mural - itens do carrossel da home
app.get('/mural', (req, res) => {
    res.json(muralItems);
});

// ---------- login ----------

// POST /login - aceita qualquer e-mail e senha, desde que preenchidos
app.post('/login', (req, res) => {
    const { email, password } = req.body ?? {};

    if (isBlank(email) || isBlank(password)) {
        return res.status(400).json({ message: 'Informe e-mail e senha válidos.' });
    }
    res.json({ email: email.trim() });
});

// ---------- eventos ----------

// GET /events - lista todos, em ordem de data
app.get('/events', (req, res) => {
    const sorted = [...events].sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time));
    res.json(sorted);
});

// POST /events - cria um evento
app.post('/events', (req, res) => {
    const { title, date, time, description } = req.body ?? {};

    if (isBlank(title) || isBlank(date)) {
        return res.status(400).json({ message: 'Informe o título e a data.' });
    }
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
        return res.status(400).json({ message: 'Data inválida. Use o formato AAAA-MM-DD.' });
    }

    const event = {
        id: nextEventId++,
        title: title.trim(),
        date: date,
        time: time || '',
        description: String(description ?? '').trim(),
    };
    events.push(event);
    res.status(201).json(event);
});

// DELETE /events/:id - remove um evento
app.delete('/events/:id', (req, res) => {
    const index = events.findIndex(e => e.id === Number(req.params.id));
    if (index === -1) {
        return res.status(404).json({ message: 'Evento não encontrado.' });
    }
    events.splice(index, 1);
    res.sendStatus(204);
});

// ---------- ouvidoria ----------

// POST /complaints - recebe uma mensagem anônima (não guarda nenhum dado de quem enviou)
app.post('/complaints', (req, res) => {
    const { subject, category, message } = req.body ?? {};

    if (isBlank(subject) || !complaintCategories.includes(category) || isBlank(message) || message.trim().length < 10) {
        return res.status(400).json({ message: 'Preencha o assunto, escolha uma categoria e descreva a situação (mínimo 10 caracteres).' });
    }

    complaints.push({ subject: subject.trim(), category: category, message: message.trim() });
    console.log('Nova mensagem na ouvidoria (' + category + '): ' + subject.trim());
    res.status(201).json({ message: 'Mensagem recebida.' });
});

app.listen(PORT, () => {
    console.log('Backend do DAComp rodando em http://localhost:' + PORT);
});
