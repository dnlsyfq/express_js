const express = require('express');

const app = express();

/*

// Use static server to serve the Express Yourself Website

app.use(express.static('public'));

// Open a call to `app.get()` here:

app.get('/expressions',(req,res,next)=>{
  console.log(req)
})

  */

/*
const monsters = [
  { type: 'werewolf' }, 
  { type: 'hydra' }, 
  { type: 'chupacabra' }
];
app.get('/monsters', (req, res, next) => {
  res.send(monsters);
});

*/



module.exports = { app };

