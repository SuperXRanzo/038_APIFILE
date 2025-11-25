require("dotenv").config();

const development = {
  username: process.env.DB_USER,
  password: process.env.DB_PASS,
  database: process.env.DB_DATABASE,
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  dialect: process.env.DB_DIALECT
}

const test = {
  username: process.env.DB_USER,
  password: process.env.DB_PASS,
  database: process.env.DB_DATABASE_TEST,
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  dialect: process.env.DB_DIALECT
};

const production = {
  username: process.env.DB_USER,
  password: process.env.DB_PASS,
  database: process.env.DB_DATABASE_PROD,
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  dialect: process.env.DB_DIALECT
};

const db = require('../models');

async function connectionDatabase() {
  try {
    await db.sequelize.authenticate();
    console.log('Koneksi database berhasil!');

    await db.sequelize.sync({alter: true });
    console.log('Sinkronisasi model berhasil!');
  
  } catch (err) {
    console.error('Koneksi database gagal:', err.meessage);
    process.exit(1);
  }
}

module.exports = { development, test, production };