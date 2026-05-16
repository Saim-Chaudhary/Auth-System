const express = require('express');
const app = express();
const dotenv = require('dotenv');
const connectDB = require('./src/config/db');
const authRoutes = require('./src/routes/authRoutes');

dotenv.config();

connectDB();

app.use(express.json());

app.get('/', (req, res) => {
    res.json({
        "success" : true,
        "message" : "API is Running...."
    });
});


app.use('/api/auth', authRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});