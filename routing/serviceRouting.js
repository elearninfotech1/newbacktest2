const express = require("express");
const ServiceModel = require("../model/serviceModel");
const serviceRouting = express.Router();

serviceRouting.get("/services", async (req, res) => {
  try {
    const studentdata = await ServiceModel.find();
    if (studentdata.length > 0) {
      res.send(studentdata);
    } else {
      res.send({ message: "Data is not available" });
    }
  } catch (err) {
    res.send(err);
  }
});

serviceRouting.get("/services/:sername", async (req, res) => {
  try {
    const studentdata = await ServiceModel.findOne({
      sname: req.params.sername,
    });
    if (studentdata) {
      res.send(studentdata);
    } else {
      res.send({ message: "Data is not available" });
    }
  } catch (err) {
    res.send(err);
  }
});

serviceRouting.delete("/services/:sid", async (req, res) => {
  try {
    const studentdata = await ServiceModel.deleteOne({
      _id: req.params.sid,
    });
    if (studentdata.deletedCount > 0) {
      res.send({ message: "Service Deleted Succ..." });
    } else {
      res.send({ message: "Data is not available" });
    }
  } catch (err) {
    res.send(err);
  }
});

serviceRouting.post("/services", async (req, res) => {
  try {
    const serviceData = new ServiceModel(req.body);
    const result = await serviceData.save();
    if (result._id) {
      res.send({
        message: "Service created successfully",
        serviceData: result,
      });
    } else {
      res.send({ message: "Failed to create service" });
    }
  } catch (error) {
    res.send({ message: "Error creating service", error: error.message });
  }
});

module.exports = serviceRouting;
