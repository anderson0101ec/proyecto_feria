const express = require ("express");
const cors = require( "cors");
const app = express();
const ventasRoutes = require ("./routes/ventas.routes.js");



app.use(cors());
app.use(express.json({limit: '50mb'}));
app.use(express.urlencoded({extended: true,limit: '50mb'}));

app.use("/api", ventasRoutes);

module.exports = app;
