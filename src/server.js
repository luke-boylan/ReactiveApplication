"use strict"; // enforces typing
//import {destination} from "./FrontEnd/index.html";
const express = require("express"); // using commonJS 
const path = require("path");
const app = express(); // initialises an express server. can use the app object to add middleware layers to the express stack
const port = 3000;
const ip = "127.0.0.1";

// Serve static files from ./public
const FrontendPath = path.resolve("./FrontEnd");
app.use(express.static(FrontendPath)); // will serve the pages in FrontEnd as the middleware functionality

// simple route
app.get('/returnWeather', (req, res) => res = handleDestination(req))
//app.get('/saygoodbye', saygoodbye)

// start server
app.listen(port,ip, () => {
console.log(`server listening on http://${ip}:${port}/`);
});

function handleDestination(req)
{
    fetch()
    console.log(req.query.city);
}

