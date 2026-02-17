const express = require("express");
const cors = require("cors");
const registerRouter = require("./routing/registerRouting");
const serviceRouting = require("./routing/serviceRouting");
const subServiceRouting = require("./routing/subServiceRouting");
const serviceProviderRouting = require("./routing/serviceProviderRouting");
const bookServiceRouting = require("./routing/bookserviceRouting");
const contactRouting = require("./routing/contactRouting");
const offerRouting = require("./routing/offerRouting");
require("./dbconfig/dbconfig");
const app = express();
const port = 4000;

app.use(cors());
app.use(express.json());
app.use("/", registerRouter);
app.use("/", serviceRouting);
app.use("/", subServiceRouting);
app.use("/", serviceProviderRouting);
app.use("/", bookServiceRouting);
app.use("/", contactRouting);
app.use("/", offerRouting);

app.listen(port, () => console.log(`Server is ready on ${port}`));
