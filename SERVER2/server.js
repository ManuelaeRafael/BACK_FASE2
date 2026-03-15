
const http = require('http')
let port = 3000
let host = 'localhost'

const server = http.createServer((req, res)=>{
    //header
    res.setHeader('Content-Type', 'text/html')

    res.write('<h1>pedido aceite1</h1>')
    res.write('<h2>pedido aceite2</h2>')
    res.write('<h3>pedido aceite3</h3>')
    res.end();


})
server.listen(port, host, ()=>{
    console.log('Servidor iniciado.')
})
