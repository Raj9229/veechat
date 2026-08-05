const express = require('express');
const http = require("http");
require("dotenv").config();
const {Server} = require("socket.io");
const app = express();
const server = http.createServer(app);
const io = new Server(server);


const PORT = process.env.PORT || 3000;


app.set("view engine", "ejs");
app.use(express.static("public"));


app.get("/", (req, res) => {
    res.render("index");
});


io.on("connection", (socket) => {
    console.log("User Connected: " );

    socket.on("chat message", (msg) => {
        console.log("Message: " + msg);
        io.emit("chat message", msg);
    });

socket.on("disconnect", () => {
    console.log("❌ User Disconnected");
    });

});


server.listen(PORT, () => {
    console.log(`Server Running on Port ${PORT}`);
    console.log(`http://localhost:${PORT}`);
});

