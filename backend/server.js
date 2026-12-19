const dns = require("dns");

dns.setServers(["8.8.8.8"]);

const express = require("express");
const cors = require("cors");
const authRouter = require("./routes/authRoutes")
const userRouter = require("./routes/userRoutes")
const postRouter = require("./routes/postRoutes")
const commentRoute = require("./routes/commentRoute");
const connectionRoute = require("./routes/connectionRoute");
require("dotenv").config();

const DBConnect = require("./config/db");

const app = express();
app.use(cors());
app.use(express.json());
DBConnect();

app.get("/", (req, res) => {
    res.json("DevConnect Is Running !")
});
app.use("/auth", authRouter);
app.use("/user", userRouter);
app.use("/", postRouter);
app.use("/post", commentRoute);
app.use("/connection", connectionRoute);
const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server Running on http://localhost:${PORT}`)
})