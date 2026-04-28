// import express from "express";
// import 'dotenv/config.js';

// //Routers
// import authRoutes from "./routes/authRoutes.js";

// //initialize the app
// const app = express();


// //add Middlewares here
// app.use(express.json());

// //This is used to log the request on the console
// app.use((req, res, next) =>{
//     console.log(req.path, req.method);
//     next();
// })

// //Start the app
// try{
//     app.listen(process.env.PORT || 4000, () =>{
//         console.log(`Listening to port ${process.env.PORT || 4000}...`);
//     })
// }catch(e){
//     console.log(e);
// }

// app.use('/auth', authRoutes);

// //if no request matches the endpoints from the user
// //This endpoint will send a 404 not found error to the client
// app.use((req, res) =>{
//     res.status(404).json({success: false, message: 'No such endpoint exists'});
// });

import express from "express";
import "dotenv/config.js";

// routers
import profileRoutes from "./routes/studentProfileRoutes.js";

const app = express();

const PORT = process.env.PORT || 4000;

// middleware
app.use(express.json());

app.use((req, res, next) => {
    console.log(req.path, req.method);
    next();
});

// routes
app.use("/api/profiles", profileRoutes);

// 404
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: "No such endpoint exists"
    });
});

// start server
app.listen(PORT, () => {
    console.log(`Listening to port ${PORT}...`);
});