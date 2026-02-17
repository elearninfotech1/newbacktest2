const express = require("express");
const StudentModel = require("../model/studentModel");
const studentRouter = express.Router();

studentRouter.get("/student", async (req, res) => {
  try {
    const studentdata = await StudentModel.find();
    if (studentdata.length > 0) {
      res.send({ message: "Data is available", data: studentdata });
    } else {
      res.send({ message: "Data is not available" });
    }
  } catch (err) {
    res.send(err);
  }
});

studentRouter.post("/student", async (req, res) => {
  try {
    const studentdata = new StudentModel(req.body);
    const result = await studentdata.save();
    if (result._id) {
      res.send({ message: "Student Data Added Successfully", data: result });
    } else {
      res.send({ message: "Failed to add student data" });
    }
  } catch (err) {
    res.send(err);
  }
});

studentRouter.put("/student/:sid", async (req, res) => {
  try {
    const sid = req.params.sid;
    const studentData = await StudentModel.updateOne(
      { _id: sid },
      { $set: req.body },
    );
    if (studentData.modifiedCount > 0) {
      res.send({ message: "Student Data Updated Successfully" });
    } else {
      res.send({ message: "Student Data Updation Failed" });
    }
  } catch (err) {
    res.send(err);
  }
});

studentRouter.delete("/student/:sid", async (req, res) => {
  try {
    const sid = req.params.sid;
    const studentdata = await StudentModel.deleteOne({ _id: sid });
    if (studentdata.deletedCount > 0) {
      res.send({ message: "Student Data Deleted Successfully" });
    } else {
      res.send({ message: "Student Data Deletion Failed" });
    }
  } catch (err) {
    res.send(err);
  }
});

studentRouter.get("/student/:sid", async (req, res) => {
  try {
    const sid = req.params.sid;
    const studentdata = await StudentModel.findOne({ _id: sid });
    if (studentdata) {
      res.send({ message: "Data is available", data: studentdata });
    } else {
      res.send({ message: "Data is not available" });
    }
  } catch (err) {
    res.send(err);
  }
});

module.exports = studentRouter;
