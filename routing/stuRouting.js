const express = require("express");
const connection = require("../dbconfig/dbconnect");
const stuRouting = express.Router();

stuRouting.get("/stu", (req, res) => {
  try {
    connection.query("select * from emp", (err, result) => {
      if (err) throw err;
      res.send({ message: "Student data fetched successfully", data: result });
    });
  } catch (err) {
    res.send(err);
  }
});

stuRouting.get("/stu/:sid", (req, res) => {
  try {
    const sid = req.params.sid;
    connection.query(`select * from emp where id=${sid}`, (err, result) => {
      if (err) throw err;
      res.send({ message: "Student data fetched successfully", data: result });
    });
  } catch (err) {
    res.send(err);
  }
});

stuRouting.post("/stu", (req, res) => {
  try {
    const { id, name, address } = req.body;
    connection.query(
      `insert into emp(id,name,address) values(${id},'${name}','${address}')`,
      (err, result) => {
        if (err) throw err;
        res.send({ message: "Student inserted successfully" });
      },
    );
  } catch (err) {
    res.send(err);
  }
});

stuRouting.delete("/stu/:sid", (req, res) => {
  try {
    const sid = req.params.sid;
    connection.query(`delete from emp where id=${sid}`, (err, result) => {
      if (err) throw err;
      res.send({ message: "Student deleted successfully" });
    });
  } catch (err) {
    res.send(err);
  }
});

stuRouting.put("/stu/:sid", (req, res) => {
  try {
    const sid = req.params.sid;
    const { name, address } = req.body;
    connection.query(
      `update emp set name='${name}', address='${address}' where id=${sid}`,
      (err, result) => {
        if (err) throw err;
        res.send({ message: "Student updated successfully" });
      },
    );
  } catch (err) {
    res.send(err);
  }
});

module.exports = stuRouting;
