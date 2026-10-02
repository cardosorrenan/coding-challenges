const express = require('express');
const mongoose = require('mongoose');
const path = require('path');

const cors = require('cors');

const app = express();


app.use(cors());

const server = require('http').Server(app);
const io = require('socket.io')(server);

io.on('connection', (socket) => {
  socket.on('connectRoom', (box) => {
    socket.join(box);
  });
});

// Connection string comes from the environment — never commit credentials.
// See .env.example for the shape; export MONGO_URL before starting the server.
mongoose.connect(process.env.MONGO_URL, {
  useNewUrlParser: true,
});

app.use((req, res, next) => {
  req.io = io;

  return next();
});


app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/files', express.static(path.resolve(__dirname, '..', 'tmp')));
app.use(require('./routes'));


server.listen(process.env.PORT || 3334);
