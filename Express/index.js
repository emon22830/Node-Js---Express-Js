 const express = require('express');
 const app = express();

 app.get('/',(req,res)=>{
    return res.send("Hello, From Home Page")
 }
);



app.get('/users',(req,res)=>{
     const html = `
     <ul>
     ${users.map(user=>`<li>${user.first_name}</li>`)}


     </ul>`
     res.send(html)
})
 
app.listen(5000,()=>{
    console.log("Server is running on port 5000");
});