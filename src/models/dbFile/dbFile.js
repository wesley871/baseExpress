import { DatabaseSync } from 'node:sqlite';

export default new DatabaseSync('./src/models/dbFile/fileSqlite.sqlite')