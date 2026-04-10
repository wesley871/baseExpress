import express, { json, urlencoded, static as static_} from 'express';
import { resolve } from 'node:path';
import { renderFile } from 'ejs';
import { serve, setup } from "swagger-ui-express";
import swaggerFile from './swaggerFile.js';
import routers from './controllers/routers/routers.js'

var app = express();

app.use(json());
app.use(urlencoded({ extended: true }));
app.use(static_(resolve('./src/public')));
app.set('view engine', 'html');
app.set('views', resolve('./src/views'));
app.engine('.html', renderFile)  ;

app.use("/docs", serve, setup(swaggerFile));
app.use(routers);

app.listen(3000);
// Nikinho dos batuque passou por aqui