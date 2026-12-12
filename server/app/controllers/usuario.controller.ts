import type { Request, Response } from 'express';
import * as Usuario from '../models/func_db';
import { calcular_melhor_rota } from '../models/rota';
import { Callback, NaoEncontrado } from '../types';

// devolve o resultado do model como resposta HTTP
const responder = <T>(res: Response): Callback<T> => (err, dados) => {
    if (err) {
        const status = err instanceof NaoEncontrado ? 404 : 500;
        res.status(status).send({ msg: err.message || 'Error' });
        return;
    }
    res.send(dados);
};

export const get_usuario = (req: Request, res: Response) => {
    const { nome, email, telefone } = req.query;
    Usuario.get_usuario({ nome, email, telefone }, responder(res));
};

export const add_usuario = (req: Request, res: Response) => {
    Usuario.create_usuario(req.body, responder(res));
};

export const update_usuario = (req: Request, res: Response) => {
    Usuario.update_usuario(req.body, responder(res));
};

export const delete_usuario = (req: Request, res: Response) => {
    Usuario.delete_usuario(req.body.id, responder(res));
};

export const melhor_rota = (_req: Request, res: Response) => {
    Usuario.get_usuario(null, (err, dados) => {
        if (err || !dados) {
            responder(res)(err);
            return;
        }
        res.send(calcular_melhor_rota(dados));
    });
};
