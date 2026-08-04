const express = require('express');
const cors = require('cors');

require('dotenv').config()

const todoRoutes = require('./routes/todo.route')
const authRoutes = require('./routes/auth.route')
const app = express();

app.use(cors());
app.use(express.json());

app.use('/todos',todoRoutes);
app.use('/auth',authRoutes);

app.listen(process.env.PORT,(()=>{
    console.log(`Server listening on http://localhost:${process.env.PORT}`)
}))

