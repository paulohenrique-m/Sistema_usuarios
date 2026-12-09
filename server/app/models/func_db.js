const sql = require("./db.js");

const Usuario = function(usuario) {
    this.id = usuario.id;
    this.nome = usuario.nome;
    this.email = usuario.email;
    this.telefone = usuario.telefone;
    this.coordenada_x = usuario.coordenada_x;
    this.coordenada_y = usuario.coordenada_y;
};

Usuario.get_usuario = (usuario, results) =>{
    let query = "SELECT * FROM tb_usuario WHERE ativo";
    const valores = [];

    if(usuario){
        // o nome da coluna vem desta lista fixa; o valor vai sempre como parâmetro
        for (const coluna of ["nome", "email", "telefone"]) {
            if (usuario[coluna]) {
                valores.push(`%${usuario[coluna]}%`);
                query += ` AND ${coluna} ILIKE $${valores.length}`;
            }
        }
    }
    query += " ORDER BY id ASC";
    sql.query(query, valores, (err, res) =>{
        if(err){
            console.log(err);
            results(null, err);
            return;
        }
        results(null, res.rows);
    });
};

Usuario.update_usuario = (usuario, results) => {
    sql.query(
        `UPDATE tb_usuario SET nome=$1, email=$2, telefone=$3, coordenada_x=$4, coordenada_y=$5
        WHERE id=$6`,
        [usuario.nome, usuario.email, usuario.telefone, usuario.coordenada_x, usuario.coordenada_y, usuario.id],
        (err, res) => {
            if (err) {
                console.error(err);
                results(null, err);
                return;
            }
            if (res.affectedRows == 0) {
                results({"msg":"não encontrado"}, null);
                return;
            }
            console.log("atualizado com sucesso");
            results(null, res.rows)
        }
    )
};

Usuario.create_usuario = (usuario, results) => {
    const query = `INSERT INTO tb_usuario (nome, email, telefone, coordenada_x, coordenada_y)
    VALUES($1, $2, $3, $4, $5) RETURNING *`;
    const valores = [usuario.nome, usuario.email, usuario.telefone, usuario.coordenada_x, usuario.coordenada_y];
    sql.query(query, valores, (err, res) =>{
        if(err) {
            console.error(err);
            results(err, null);
            return;
        }
        console.log("Usuario criado com sucesso");
        results(null, res.rows);
    });
};

Usuario.delete_usuario = (id, results) => {
    sql.query(
        "UPDATE tb_usuario SET ativo = false WHERE id = $1",
        [id],
        (err, res) => {
            if (err) {
                console.error(err);
                results(null, err);
                return;
            }
            if (res.affectedRows == 0) {
                results({"msg":"usuário não encontrado"}, null);
                return;
            }
            console.log("Usuário desativado com sucesso");
            results(null, res.rows)
        }
    )
};

module.exports = Usuario;
