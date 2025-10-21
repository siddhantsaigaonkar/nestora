import express from 'express';
import mongoose from 'mongoose';

const app = express();
let port = 3003;
mongoose.connect('mongodb://127.0.0.1:27017/nestora')
  .then(() => console.log("connected!")).catch((err) => `some err ${err}`)

  

app.listen(port, () => {
    console.log(`app is listen on port no ${port}`);
    
  })