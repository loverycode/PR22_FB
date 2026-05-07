const express=require('express');
const app=express();
const PORT = 3002;

app.get('/', (req, res) =>{
    res.json({
        message: 'Ответ от backend-сервера',
        port: PORT,
        server: 'Сервер 3 резерв',
        timestamp: new Date().toISOString()
    });
});

app.get('/health', (req, res)=>{
    res.json({status:'OK', port: PORT});
});
app.listen(PORT, ()=>{
    console.log(`Сервер 3(резерв) запущен на парту ${PORT} `);
});