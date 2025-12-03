const express = require('express');
const app = express();
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const cors = require('cors');

app.use(bodyParser.json());
app.use(cors());

// CONNECT DB
mongoose.connect("mongodb://127.0.0.1:27017/tododb")
  .then(() => console.log("MongoDB connected successfully"))
  .catch(err => console.log(err));

// LOAD MODELS
require('./api/models/todoListModel');

// LOAD ROUTES
const routes = require('./api/routes/todoListRoutes');
routes(app);

// START SERVER
app.listen(3000, () => {
  console.log("todo list RESTful API server started on: 3000");
});
