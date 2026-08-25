module.exports = (req, res) => {
    res.setHeader('Access-Control-Allow-Credentials', true);
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,PATCH,DELETE,POST,PUT');
    res.setHeader(
        'Access-Control-Allow-Headers',
        'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version'
    );

    if (req.method === 'OPTIONS') {
        res.status(200).end();
        return;
    }

    if (req.method === 'POST') {
        const { nome, email, telefono, messaggio } = req.body || {};
        
        console.log('--- NUOVO MESSAGGIO DAL SITO ---');
        console.log(`Nome: ${nome}`);
        console.log(`Email: ${email}`);
        console.log(`Telefono: ${telefono}`);
        console.log(`Messaggio: ${messaggio}`);
        console.log('--------------------------------');

        return res.status(200).json({
            success: true,
            message: 'Messaggio inviato con successo! Ti ricontatteremo a breve.'
        });
    }

    return res.status(405).json({ error: 'Method Not Allowed' });
};
