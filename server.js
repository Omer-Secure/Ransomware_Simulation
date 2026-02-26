const express = require('express');
const path = require('path');

const app = express();
const PORT = 3001; // Using 3001 to avoid conflict if the other one is running

app.use(express.static(path.join(__dirname, 'public')));

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
    console.log(`\n>>> Ransomware Simulation Lab running at http://localhost:${PORT}`);
    console.log(`>>> WARNING: This is an educational simulation. Do not use for malicious purposes.`);
});
