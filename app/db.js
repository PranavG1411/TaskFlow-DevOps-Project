const { Pool } = require("pg");

const pool = new Pool({
  user: "taskflow_user",
  host: "localhost",
  database: "taskflow_db",
  password: "taskflow_pass",
  port: 5432,
});

module.exports = pool;
