const http = require('http');
const fs = require('fs');
let port = 3000;
let host = 'localhost';

const server = http.createServer((req,res)=>{
    res.setHeader('Content-Type', 'text/html');

    let html_page = '';
    switch(req.url){
        case '/':
            html_page = 'home.html'
            res.statusCode = 200
            break;

        case '/home':
            html_page = 'home.html'
            res.statusCode = 200
            break;

        case '/casteloCeu':
            html_page = 'casteloCeu.html'
            res.statusCode = 200
            break;       

        case '/servicoEntregasKiki':
            html_page = 'servicoKiki.html'
            res.statusCode = 200
            break;

        case '/princesaMononoke':
            html_page = 'princesaMononoke.html'
            res.statusCode = 200
            break;


        case '/viagemDeChihiro':
            html_page = 'viagemChihiro.html'
            res.statusCode = 200
            break;

        case '/casteloAnimado':
            html_page = 'casteloAnimado.html'
            res.statusCode = 200
            break;

        case '/contoPrincesaKaguya':
            html_page = 'contosKaguya.html'
            res.statusCode = 200
            break;

        default:
            html_page = '404.html'
            res.statusCode = 404
            break;
    }
            fs.readFile('./HTML/'+html_page,(err,data)=>{
                if(err){
                    console.log('error');
                    res.statusCode = 404;
                    res.end();
                }
                else{
                   res.write(data);
                   res.end(); 
                }
            });
})
server.listen(port,host,()=>{
    console.log('Servidor está no ar!!');


})
