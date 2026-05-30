const express = require('express')
const app = express()
const port = 3000

app.use(function(req,res,next) {
    
    console.log("middleware here");
    next();
});
app.use(function(req,res,next) {

    console.log("middleware 2 here");
    next();
});

app.get('/', (req, res) => {
  res.send('Hello World!')
})
app.get('/profile', (req, res) => {
  res.send('Hello From Profile !')
})

app.listen(3000, () =>{
    console.log(`Example app listening on port ${port}`)
})