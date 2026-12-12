

```
<server address>:<port number>/api-endpoint
```

Express server will search through any registered routes in order and try to match /api-endpoint.


```
// wrong 
app.get('/another-route', (req, res, next) => {
  // route handling
})

// correct
app.get('/expressions', (req, res, next) => {
  res.send();
})

```



## Routes - Single expression

```
const monsters = { 
  hydra: { height: 3, age: 4 }, 
  dragon: { height: 200, age: 350 } 
};

// GET /monsters/hydra
app.get('/monsters/:name', (req, res, next) => {
  console.log(req.params); // { name: 'hydra' }
  res.send(monsters[req.params.name]); // { height: 3, age: 4 }
});

```

```
const express = require('express');
const app = express();

// Serves Express Yourself website
app.use(express.static('public'));

const { getElementById, seedElements } = require('./utils');

const expressions = [];
seedElements(expressions, 'expressions');

app.get('/expressions', (req, res, next) => {
  res.send(expressions);
});

// Add a new call to app.get('/expressions/:id') here
app.get('/expressions/:id',(req,res,next)=>{
  const expr = getElementById(req.params.id,expressions);
  res.send(expr);
})



// export app for use in main.js and for testing
module.exports = { app };

```