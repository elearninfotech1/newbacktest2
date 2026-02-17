const mongoose = require("mongoose");
const conUrl =
  "mongodb+srv://elearninfotech1_db_user:pRY8uyl6K5AAUETB@newbacktest12.ant4qkr.mongodb.net/elearn_db?appName=newbacktest12";

mongoose
  .connect(conUrl)
  .then((con) => {
    console.log("DB connected successfully");
  })
  .catch((err) => {
    console.log(err);
  });
