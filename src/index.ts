import connectDB from "./Configuration/db";
import express,{ Express, Request, Response, NextFunction } from "express";
import dotenv from 'dotenv'
dotenv.config()

// intialize express server
const app: Express = express()

// set environmental variables 
const Port = process.env.PORT || 5000

// middlewares
app.use(express.json())

// connect database
const startServer =  async () => {
    try {
        await connectDB()
        app.listen(Port, () => {
            console.log(`Server is running on port ${Port}`);
        })
    } catch {
        console.error('Failed to start server due to database connection error');
    }
}

startServer()