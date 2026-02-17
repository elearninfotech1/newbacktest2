const express = require("express");
const RegisterModel = require("../model/registerModel");
const registerRouter = express.Router();

registerRouter.post("/register", async (req, res) => {
  try {
    const registerdata = new RegisterModel(req.body);
    const result = await registerdata.save();
    if (result._id) {
      res.send({ message: "Register Data Added Successfully", data: result });
    } else {
      res.send({ message: "Failed to add register data" });
    }
  } catch (err) {
    res.send(err);
  }
});

registerRouter.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    const registerData = await RegisterModel.findOne({ email: email });
    if (!registerData) {
      res.send({ message: "User not found" });
    } else if (registerData.password !== password) {
      res.send({ message: "Invalid Password" });
    } else {
      res.send({ message: "Login Successful", data: registerData });
    }
  } catch (err) {
    res.send(err);
  }
});

module.exports = registerRouter;
