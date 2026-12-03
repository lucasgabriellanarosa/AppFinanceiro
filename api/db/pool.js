const { Pool } = require("pg");

module.exports = new Pool({
  host: "localhost",
  user: "postgres",
  port: 5432,
  password: "123",
  database: "postgres",
});
