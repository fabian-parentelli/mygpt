import express from 'express';
import cors from 'cors';
import env from './config/env.config.js';
import router from './router/routes.router.js';

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/api/gpt', router);

app.listen(env.port, () => console.log(`Server corriendo en puerto ${env.port}`));