import dbSqlite from '../dbFile/dbFile.js';

export function insertUser(nome, nascimento){
    console.log(nome, nascimento);
    const query = dbSqlite.prepare('INSERT INTO user (nome, nascimento) VALUES (?, ?)');
    const response = query.run(nome, nascimento);
    console.log(response);
    return response;
}