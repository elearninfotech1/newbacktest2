const express = require("express");
const nodemailer = require("nodemailer");
const contactRouting = express.Router();

contactRouting.post("/contactus", async (req, res) => {
  try {
    const { name, email, phone, subject, message } = req.body;
    const transport = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: "elearninfotech1@gmail.com",
        pass: "rxqo hyhm egro xrdk",
      },
    });
    const mailOption = {
      from: "elearninfotech1@gmail.com",
      to: "enuttech@gmail.com",
      subject: "From Contact Page",
      text: `Name is ${name}
Email is ${email}
Phone:${phone},
message:${message}`,
    };

    transport.sendMail(mailOption, (err, result) => {
      if (err) throw err;
      res.send("Mail Send Succc...");
    });
  } catch (error) {
    res.send({ message: "Error creating sub service", error: error.message });
  }
});

module.exports = contactRouting;
