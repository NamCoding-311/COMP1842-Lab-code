// PART 1: express (framework)
const express = require('express');
const app = express();
const mongoose = require('mongoose');
const DATABASE_URI = "mongodb://localhost:27017/vocab-builder";
// connect to database
mongoose.connect(DATABASE_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
  .then(() => console.log('Connect to DB succeed!'))
  .catch((err) => console.error('Connect to DB failed! ' + err));

// 3. parser (input) - get the input from client's request
app.use(express.json());
// 4. cors ( without cors frontend can't call API)
const cors = require('cors');
app.use(cors());
// import router
const vocabRoute = require('./api/routes/vocabRoute');

vocabRoute(app);

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Server is running at port ${PORT}`);
});
