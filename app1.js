const express = require("express");
const cors = require("cors");
const stuRouting = require("./routing/stuRouting");

const app = express();
const port = 4000;

app.use(cors());
app.use(express.json());
app.use("/", stuRouting);

app.listen(port, () => console.log(`Server is ready on ${port}`));
