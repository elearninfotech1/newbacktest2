const express = require("express");
const BookServiceModel = require("../model/bookserviceModel");
const bookServiceRouting = express.Router();

bookServiceRouting.post("/bookservice", async (req, res) => {
  try {
    const bookserviceData = new BookServiceModel(req.body);
    const result = await bookserviceData.save();
    if (result._id) {
      res.send({
        message: "Service Booked successfully",
        subserviceData: result,
      });
    } else {
      res.send({ message: "Failed to create sub service" });
    }
  } catch (error) {
    res.send({ message: "Error creating sub service", error: error.message });
  }
});

module.exports = bookServiceRouting;
