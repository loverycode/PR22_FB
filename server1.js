//для тестов запустить 3 сервера отдельно 
//for i in {1..10}; do echo "=== Запрос $i ==="; curl -s http://localhost:8080/ | grep server; done
//создали конфигурацию nginx где указали все 3 сервера и указали настройки отказоустойчивости
const express=require('express');
const app=express();
const PORT = 3000;

app.get('/', (req, res) =>{
    res.json({
        message: 'Ответ от backend-сервера',
        port: PORT,
        server: 'Сервер 1',
        timestamp: new Date().toISOString()
    });
});

app.get('/health', (req, res)=>{
    res.json({status:'OK', port: PORT});
});
app.listen(PORT, ()=>{
    console.log(`Сервер 1 запущен на парту ${PORT} `);
});