const express = require("express");
const OfferModel = require("../model/offerModel");
const offerRouting = express.Router();

offerRouting.get("/offers", async (req, res) => {
  try {
    const offerdata = await OfferModel.find();
    if (offerdata.length > 0) {
      res.send(offerdata);
    } else {
      res.send({ message: "Data is not available" });
    }
  } catch (err) {
    res.send(err);
  }
});

offerRouting.post("/offers", async (req, res) => {
  try {
    const offerData = new OfferModel(req.body);
    const result = await offerData.save();
    if (result._id) {
      res.send({
        message: "Offer created successfully",
        offerData: result,
      });
    } else {
      res.send({ message: "Failed to create Offer" });
    }
  } catch (error) {
    res.send({ message: "Error creating service", error: error.message });
  }
});

module.exports = offerRouting;
