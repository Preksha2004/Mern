import express, { request, response } from "express";
import {PORT, mongodb} from "./config.js";
import mongoose from "mongoose";
import { Card } from "./models/cards.js";
import cardRoutes from './routes/cardRoutes.js';
import productRoutes from "./routes/productRoutes.js";
import loginRoutes from "./routes/loginRoutes.js"
import cors from 'cors'
const app=express();
app.use(express.json());
app.use(
    cors({
        origin: "http://localhost:3000",
        methods: ['GET', 'POST', 'DELETE', 'PUT'],
        allowedHeaders: ['Content-Type'],
    })
);

    
app.get('/',(request,response)=>
{
    console.log(request)
    return response.status(234).send('welcome');
});

app.use('/cards',cardRoutes);
app.use("/products", productRoutes);
app.use("/login", loginRoutes);
app.use("/uploads", express.static("uploads"));

mongoose
.connect(mongodb)
.then(()=>
{
console.log('app is connected to database');
app.listen(PORT, () =>
    {
        console.log(`App is listening to PORT : ${PORT}`);
    });
})
.catch((error)=>
{
console.log(error)
});