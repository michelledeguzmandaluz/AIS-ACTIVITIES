import express from "express";
import 'dotenv/config.js';
import profileRoutes from './routes/profileRoutes.js';

//initialize the app
const app = express();


//add Middlewares here
app.use(express.json());

//This is used to log the request on the console
app.use((req, res, next) =>{
    console.log(req.path, req.method);
    next();
})

try{
    app.listen(process.env.PORT || 6000, () =>{
        console.log(`Listening to port ${process.env.PORT || 6000}...`);
        console.log(`Student Profile Management API is running on port ${process.env.PORT}`);
    })
}catch(e){
    console.log(e);
}

// Register the profile routes
app.use('/api', profileRoutes);

app.use((req, res) =>{
    res.status(404).json({success: false, message: 'No such endpoint exists'});
});