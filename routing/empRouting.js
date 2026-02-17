const express = require("express");
const EmpModel = require("../model/empModel");
const empRouting = express.Router();

empRouting.get("/employee", async (req, res) => {
  try {
    const empData = await EmpModel.find();
    if (empData.length > 0) {
      res.send({
        empData: empData,
      });
    } else {
      res.send({ message: "No employee data found" });
    }
  } catch (error) {
    res.send({
      message: "Error retrieving employee data",
      error: error.message,
    });
  }
});
empRouting.post("/employee", async (req, res) => {
  try {
    const empData = new EmpModel(req.body);
    const result = await empData.save();
    if (result._id) {
      res.send({ message: "Employee created successfully", empData: result });
    } else {
      res.send({ message: "Failed to create employee" });
    }
  } catch (error) {
    res.send({ message: "Error creating employee", error: error.message });
  }
});

empRouting.get("/employee/:eid", async (req, res) => {
  try {
    const empData = await EmpModel.findOne({ _id: req.params.eid });
    if (empData) {
      res.send({
        empData: empData,
      });
    } else {
      res.send({ message: "No employee data found" });
    }
  } catch (error) {
    res.send({
      message: "Error retrieving employee data",
      error: error.message,
    });
  }
});

empRouting.put("/employee/:eid", async (req, res) => {
  try {
    const empData = await EmpModel.updateOne(
      { _id: req.params.eid },
      { $set: req.body },
    );
    if (empData.modifiedCount > 0) {
      res.send({ message: "Employee updated successfully" });
    } else {
      res.send({ message: "Employee not found or no changes made" });
    }
  } catch (error) {
    res.send({ message: "Error updating employee data", error: error.message });
  }
});
empRouting.delete("/employee/:eid", async (req, res) => {
  try {
    const studentData = await EmpModel.deleteOne({ _id: req.params.eid });
    if (studentData.deletedCount > 0) {
      res.send({ message: "Employee deleted successfully" });
    } else {
      res.send({ message: "Employee not found or already deleted" });
    }
  } catch (error) {
    res.send({ message: "Error deleting employee data", error: error.message });
  }
});

module.exports = empRouting;
