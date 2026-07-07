const express= require('express');
const cors= require('cors');
const app= express();
const dotenv=require('dotenv');
dotenv.config();
const connectDB= require('./config/db');            
connectDB();    


app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/check',(req,res)=>{
    res.send('API is running...');
});

app.use('/api/auth', require('./routes/authRoutes'));
 





















































const PORT= process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
}); 