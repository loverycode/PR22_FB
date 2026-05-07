const express=require('express');
const app=express();
const PORT = 3001;

app.get('/', (req, res) =>{
    res.json({
        message: 'Ответ от backend-сервера',
        port: PORT,
        server: 'Сервер 2',
        timestamp: new Date().toISOString()
    });
});

app.get('/health', (req, res)=>{
    res.json({status:'OK', port: PORT});
});
app.listen(PORT, ()=>{
    console.log(`Сервер 2 запущен на парту ${PORT} `);
});