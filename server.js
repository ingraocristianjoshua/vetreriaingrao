const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 4000;

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

app.post('/api/contatto', (req, res) => {
    const { nome, email, telefono, messaggio } = req.body;
    
    console.log('--- NUOVO MESSAGGIO DAL SITO ---');
    console.log(`Nome: ${nome}`);
    console.log(`Email: ${email}`);
    console.log(`Telefono: ${telefono}`);
    console.log(`Messaggio: ${messaggio}`);
    console.log('--------------------------------');

    // Simuliamo un piccolo ritardo per l'effetto di caricamento nel form
    setTimeout(() => {
        res.status(200).json({ success: true, message: 'Messaggio inviato con successo! Ti ricontatteremo a breve.' });
    }, 1000);
});

app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

if (require.main === module) {
    app.listen(PORT, () => {
        console.log(`Server avviato su http://localhost:${PORT}`);
    });
}

module.exports = app;

