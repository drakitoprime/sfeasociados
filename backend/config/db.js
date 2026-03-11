import mysql from "mysql2/promise";

const db = mysql.createPool({
  host: "localhost",
  user: "root",
  password: "",
  database: "sfeasociados", // 👈 tu base de datos
});

export default db;