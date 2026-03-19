import express from 'express';
import { resolve } from 'node:path';
import { renderFile } from 'ejs';
import routers from './controllers/routers/routers.js'

var app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(resolve('./src/public')));
app.set('view engine', 'html');
app.set('views', resolve('./src/views'));
app.engine('.html', renderFile)  

app.use(routers);

app.listen(3000)