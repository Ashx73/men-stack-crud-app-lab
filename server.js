const dotenv = require ('dotenv')
dotenv.config();
const express = require('express');
const mongoose = require('mongoose');
const methodOverride = require('method-override');
const morgan = require('morgan');
const app = express();

// mongoose/mongodb connection
mongoose.connect(process.env.MONGODB_URI).catch((error)=>{
    console.log('MongoBD connection error:', error.message)
})
mongoose.connection.on('connected', () => {
    console.log(`connected to MangoBD ${mongoose.connection.name} 🍽️`)
})

// Middlewares
app.use(morgan('dev'));
app.use(express.urlencoded({extended: false}));
app.use(methodOverride('_method'));

// Routes
app.get('/',(req,res)=>{
    res.render('test.ejs')
})

// Listening
app.listen(3000,()=> {
    console.log('Listening on port 3000')
})