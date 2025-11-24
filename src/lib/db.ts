import mysql from 'mysql2/promise';

declare global {
  // rome-ignore lint/style/noVar: <explanation>
  var db: mysql.Pool | undefined;
}

const dbConfig = {
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_DATABASE || 'test',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
};

let db: mysql.Pool;

if (process.env.NODE_ENV === 'production') {
  db = mysql.createPool(dbConfig);
} else {
  if (!global.db) {
    global.db = mysql.createPool(dbConfig);
  }
  db = global.db;
}

export { db };
