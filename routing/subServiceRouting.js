const express = require("express");
const SubServiceModel = require("../model/subServiceModel");
const subServiceRouting = express.Router();

subServiceRouting.post("/subservices", async (req, res) => {
  try {
    const subserviceData = new SubServiceModel(req.body);
    const result = await subserviceData.save();
    if (result._id) {
      res.send({
        message: "Sub Service created successfully",
        subserviceData: result,
      });
    } else {
      res.send({ message: "Failed to create sub service" });
    }
  } catch (error) {
    res.send({ message: "Error creating sub service", error: error.message });
  }
});

subServiceRouting.get("/subservices/:sername", async (req, res) => {
  try {
    const subserviceData = await SubServiceModel.find({
      sname: req.params.sername,
    });
    if (subserviceData) {
      res.send(subserviceData);
    } else {
      res.send({ message: "Failed to create sub service" });
    }
  } catch (error) {
    res.send({ message: "Error creating sub service", error: error.message });
  }
});

subServiceRouting.get("/subservices", async (req, res) => {
  try {
    const subserviceData = await SubServiceModel.find();
    if (subserviceData) {
      res.send(subserviceData);
    } else {
      res.send({ message: "Failed get the sub service" });
    }
  } catch (error) {
    res.send({ message: "Error creating sub service", error: error.message });
  }
});

subServiceRouting.delete("/subservices/:sid", async (req, res) => {
  try {
    const studentdata = await SubServiceModel.deleteOne({
      _id: req.params.sid,
    });
    if (studentdata.deletedCount > 0) {
      res.send({ message: "Sub Service Deleted Succ..." });
    } else {
      res.send({ message: "Data is not available" });
    }
  } catch (err) {
    res.send(err);
  }
});

module.exports = subServiceRouting;
