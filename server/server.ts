import path from 'path';
import cors from 'cors';
import express from 'express';
import usuarioRoutes from './app/routes/routes';

const app = express();
const port = 5000;
const build = path.join(__dirname, '..', 'client', 'build');

// leitura de json
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// usando build do react
app.use(express.static(build));

app.use(cors());

app.get('/', (_req, res) => {
    res.sendFile(path.join(build, 'index.html'));
});

app.use('/usuarios', usuarioRoutes);

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});
