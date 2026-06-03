const mysql = require('mysql2');

const connection = mysql.createConnection({
  host: '127.0.0.1',
  port: 3306,
  user: 'root',
  password: '',
  database: 'portfolio_db',
  connectTimeout: 10000
});

connection.connect((err) => {
  if (err) {
    console.error('Error:', err);
    return;
  }
  console.log('Berhasil konek ke MySQL!');
  connection.end();
});