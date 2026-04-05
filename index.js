const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json()); // Чтобы сервер понимал JSON в теле запроса

// Временная "база данных" (пока без реальной БД)
let incidents = [
    { id: 1, title: "Происшествие в Алмазаре", status: "Active" },
    { id: 2, title: "Помощь на Юнусабаде", status: "Resolved" }
];

// Эндпоинты (Роуты)
app.get('/', (req, res) => {
    res.send('Guardia API is running...');
});

// Получить все инциденты (для карты/ленты)
app.get('/api/incidents', (req, res) => {
    res.json(incidents);
});

// Создать новый инцидент (кнопка SOS)
app.post('/api/incidents', (req, res) => {
    const newIncident = {
        id: incidents.length + 1,
        title: req.body.title,
        location: req.body.location,
        timestamp: new Date()
    };
    incidents.push(newIncident);
    res.status(201).json(newIncident);
});

app.listen(PORT, () => {
    console.log(`Сервер запущен на порту ${PORT}`);
});
