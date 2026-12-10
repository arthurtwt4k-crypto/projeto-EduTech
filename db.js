const db = require("./db.js");
require("dotebv").config();

const db = mysql.createPool({
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    ssl: {rejectunauthorized: false},
    wailtForconnections: true,
    connectionLimit: 10
})

module.express=db;