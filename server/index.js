import express from "express";
import mysql, { createConnection } from "mysql2";
import cors from "cors";
import "dotenv/config";
import { v4 as uuidv4 } from "uuid";
//variables
const app = express();
const prot = process.env.DB_PORT || 5000;
//middleware
app.use(express.json());
app.use(cors());

//creating database connection
const db = createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
});

//checking database connections
db.connect((error) => {
  if (error) {
    console.log(error);
  } else {
    console.log(`Connected to MySql database`);
  }
});
//initial get
app.get("/", (req, res) => {
  return res.send("Connected to backend.");
});
// ======= CRUD =======
app.get("/employee", (req, res) => {
  const sql = "select * from employee";
  db.query(sql, (err, result) => {
    if (err) {
      return res.status(500).json(err);
    } else {
      return res.status(200).json(result);
    }
  });
});

app.get("/employee/:id", (req, res) => {
  const { id } = req.params;

  const sql = "select * from employee where id = ?";
  db.query(sql, [id], (err, result) => {
    if (err) {
      return res.status(500).json(err);
    } else {
      return res.status(200).json(result);
    }
  });
});
app.post("/employee", (req, res) => {
  const { name, age, sex, "join year": joinYear } = req.body;
  const id = uuidv4();
  const sql =
    "insert into employee (id,name,age,sex,`join year`) values(?,?,?,?,?) ";
  db.query(sql, [id, name, age, sex, joinYear], (error, result) => {
    if (error) {
      return res.status(500).json(error);
    } else {
      return res.status(200).json(result);
    }
  });
});

app.put("/employee/:id", (req, res) => {
  const { name, age, sex, "join year": joinYear } = req.body;
  const { id } = req.params;
 
  const sql = "update employee set name= ?, age= ?, sex=?, `join year` = ? where id = ? ";
  db.query(sql, [name, age, sex, joinYear, id], (err, result) => {
    if (err) {
      return res.status(500).json(err);
    } else {
      return res.status(200).json(result);
    }
  });
});

app.delete("/employee/:id", (req, res) => {
  const { id } = req.params;

  const sql = "delete from employee where id = ?";
  db.query(sql, [id], (err, result) => {
    if (err) {
      return res.status(500).json(err);
    } else {
      return res.status(200).json(result);
    }
  });
});
//listening port
app.listen(prot, () => {
  console.log(`App is listening to the port:${prot}`);
});
