
const express = require('express')
const app = express()
const PORT = 4000;
app.get('/',(req,res) => {
    res.send('Server is running')
})
app.get('/api/jokes',(req,res) => {
    const jokes = [
        {
            id:"1",
            title:"joke1",
            content:"jokes"
        },
        {
            id:"1",
            title:"joke1",
            content:"jokes"
        },
        {
            id:"2",
            title:"joke2",
            content:"jokes"
        },
        {
            id:"3",
            title:"joke3",
            content:"jokes"
        },
        {
            id:"4",
            title:"joke4",
            content:"jokes"
        }
    ]
    res.send(jokes)
})
app.listen(PORT,() => {         
    console.log("your server is live at https:localhost:400");
    
})