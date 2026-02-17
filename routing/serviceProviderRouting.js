const express = require("express");
const ServiceProviderModel = require("../model/serviceProviderModel");
const serviceProviderRouting = express.Router();

serviceProviderRouting.post("/spdata", async (req, res) => {
  try {
    const serviceproviderData = new ServiceProviderModel(req.body);
    const result = await serviceproviderData.save();
    if (result._id) {
      res.send({
        message: "Service Provider created successfully",
        subserviceData: result,
      });
    } else {
      res.send({ message: "Failed to create sub service" });
    }
  } catch (error) {
    res.send({ message: "Error creating sub service", error: error.message });
  }
});

serviceProviderRouting.get("/spdata/:sername/:subsername", async (req, res) => {
  try {
    const serviceproviderData = await ServiceProviderModel.find({
      sname: req.params.sername,
      subsname: req.params.subsername,
    });
    if (serviceproviderData) {
      res.send({
        message: "Service Provider Available",
        spdata: serviceproviderData,
      });
    } else {
      res.send({ message: "Failed to create sub service" });
    }
  } catch (error) {
    res.send({ message: "Error creating sub service", error: error.message });
  }
});

module.exports = serviceProviderRouting;
