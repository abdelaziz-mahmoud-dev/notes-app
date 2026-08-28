const express = require('express'); 
const cors = require('cors'); 
const dotenv = require('dotenv').config(); 
const connectDB = require('./config/db'); 
const path = require('path');
 
const port = process.env.PORT || 5000; 
 
connectDB(); 
 
const app = express(); 
 
app.use(cors()); 
app.use(express.json()); 
app.use(express.urlencoded({ extended: false })); 
 
app.use('/api/notes', require('./routes/noteRouters')); 
 
app.use('/api/auth', require('./routes/authRoutes')); 
 
app.use(express.static(path.join(__dirname, '../frontend'))); 
 
app.listen(port, () => console.log(`Server started on port ${port}`));