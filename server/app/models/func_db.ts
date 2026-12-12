import sql from './db';
import { Callback, Filtro, NaoEncontrado, Usuario } from '../types';

export const get_usuario = (filtro: Filtro | null, results: Callback<Usuario[]>) => {
    let query = 'SELECT * FROM tb_usuario WHERE ativo';
    const valores: string[] = [];

    if (filtro) {
        // o nome da coluna vem desta lista fixa; o valor vai sempre como parâmetro
        for (const coluna of ['nome', 'email', 'telefone'] as const) {
            if (filtro[coluna]) {
                valores.push(`%${filtro[coluna]}%`);
                query += ` AND ${coluna} ILIKE $${valores.length}`;
            }
        }
    }
    query += ' ORDER BY id ASC';
    sql.query<Usuario>(query, valores, (err, res) => {
        if (err) {
            console.error(err);
            results(err);
            return;
        }
        results(null, res.rows);
    });
};

export const create_usuario = (usuario: Usuario, results: Callback<Usuario[]>) => {
    const query = `INSERT INTO tb_usuario (nome, email, telefone, coordenada_x, coordenada_y)
    VALUES($1, $2, $3, $4, $5) RETURNING *`;
    const valores = [usuario.nome, usuario.email, usuario.telefone, usuario.coordenada_x, usuario.coordenada_y];
    sql.query<Usuario>(query, valores, (err, res) => {
        if (err) {
            console.error(err);
            results(err);
            return;
        }
        results(null, res.rows);
    });
};

export const update_usuario = (usuario: Usuario, results: Callback<Usuario[]>) => {
    sql.query<Usuario>(
        `UPDATE tb_usuario SET nome=$1, email=$2, telefone=$3, coordenada_x=$4, coordenada_y=$5
        WHERE id=$6`,
        [usuario.nome, usuario.email, usuario.telefone, usuario.coordenada_x, usuario.coordenada_y, usuario.id],
        (err, res) => {
            if (err) {
                console.error(err);
                results(err);
                return;
            }
            if (res.rowCount === 0) {
                results(new NaoEncontrado('usuário não encontrado'));
                return;
            }
            results(null, res.rows);
        }
    );
};

export const delete_usuario = (id: number, results: Callback<Usuario[]>) => {
    sql.query<Usuario>('UPDATE tb_usuario SET ativo = false WHERE id = $1', [id], (err, res) => {
        if (err) {
            console.error(err);
            results(err);
            return;
        }
        if (res.rowCount === 0) {
            results(new NaoEncontrado('usuário não encontrado'));
            return;
        }
        results(null, res.rows);
    });
};
