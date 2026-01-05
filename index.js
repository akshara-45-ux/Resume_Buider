//1.import json-server
const jsonServer=require("json-server")
//create server for running json file
const RBServer=jsonServer.create()
//3.create a middleware
const middleware=jsonServer.defaults()
//6.import db.json file
const router=jsonServer.router("db.json")
//4.define part to run the server
const PORT=3000
//5.Use middleware
RBServer.use(middleware)
//7.use router
RBServer.use(router)
//tell server to listen for client request
RBServer.listen(PORT,()=>{
    console.log(`Resume builder started at port number${PORT}`)
})