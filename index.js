const dns = require("dns");
dns.setServers(["8.8.8.8", "1.1.1.1"]);

require("dotenv").config();

const express = require("express");
const app = express();

const PORT = process.env.PORT || 4000;
const cookieParser= require("cookie-parser");
app.use(cookieParser());



app.use(express.json());

console.log(
    "MONGODB_URL loaded:",
    !!process.env.MONGODB_URL
);

require("./config/database").connect();

const user = require("./routes/user");
app.use("/api/v1", user);

app.listen(PORT, () => {
    console.log(`App is listening At ${PORT}`);
});