// מגישים דניאל אלימלך ואליחי אפוטה
const express = require("express");
const app = express();
const PORT = 3001;

function hello1(req,res,next){
    console.log('Hello1');
    next()
};
function hello2(req,res,next){
    console.log('Hello2');
    next()
};

app.use('/users',hello1,hello2,(req,res) =>{
    res.send(`<h1>users</h1> <p>daniel elimelech elihai afuta </p>`)
})
app.use('/',hello1,hello2,(req,res) =>{
    res.send(`<h1>/</h1> <p>daniel elimelech elihai afuta </p>`)
})

app.listen(PORT)

