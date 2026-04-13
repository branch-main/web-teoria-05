require('dotenv').config();
const express = require('express');
const path = require('path');
const pug = require('pug');
const ejs = require('ejs');
const fs = require('fs');
const hbs = require('hbs');

const app = express();
const PORT = process.env.PORT || 3000;

const engines = ['Pug', 'HBS', 'EJS'];

function dataFor(active) {
  return {
    title: 'Motores de Plantilla',
    message: 'Bienvenidos a los motores de plantilla',
    currentEngine: active,
    engines: engines.map(name => ({
      name,
      route: `/${name.toLowerCase()}`,
      active: name === active
    }))
  };
}

app.get('/', (req, res) => res.redirect('/pug'));

app.get('/pug', (req, res) => {
  const template = path.join(__dirname, 'views', 'index.pug');
  res.send(pug.renderFile(template, dataFor('Pug')));
});

app.get('/hbs', (req, res) => {
  const source = fs.readFileSync(path.join(__dirname, 'views', 'index.hbs'), 'utf8');
  res.send(hbs.handlebars.compile(source)(dataFor('HBS')));
});

app.get('/ejs', (req, res) => {
  const template = path.join(__dirname, 'views', 'index.ejs');
  ejs.renderFile(template, dataFor('EJS')).then(html => res.send(html));
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
