/* const http=require('http');
const port=process.env.PORT || 8000;
const requestHandler=function(req,res){
    return res.end('<h1>Dashboard de monitoreo de salud estructural mediante tecnologia IoT</h1>');
}
const server=http.createServer(requestHandler);
server.listen(port,function(err){
    if(err){
        console.log('error: ',err);
    }
    console.log('server is running on port: ',port);
}) */
const express=require('express');
const app=express();
const port=process.env.PORT || 8000;
const db=require('./config/pg')
/* app.get('/',function(req,res){
    return res.send('<h1>dashboard web para monitoreo de salud estructural mediante tecnologia IoT</h1>');
}) */
app.use('/',require('./routes/index'));
app.listen(port,function(err){
    if(err){
        console.log('error',err);
    }
    console.log('el servidor esta corriendo en el puerto: ',port);
})