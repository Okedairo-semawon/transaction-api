import axios from "axios";
import dotenv from "dotenv";
// import { getEnvironment } from "../functions";
dotenv.config();



const PAYSTACK_BASE_URL = process.env.PAYSTACK_BASE_URL || "https://api.paystack.co";
const callBackUrl = process.env.PAYSTACK_TEST_CALLBACK_URL 

const paystackHeaders = {
    Authorization: `Bearer ${process.env.PAYSTACK_TEST_SECRET_KEY}`,
    "Content-Type": "application/json",
}

// initialize transaction
export const initializeTransaction = async (amount: number, email: string,) => {
    try {
        const response = await axios.post(`${PAYSTACK_BASE_URL}/transaction/initialize`,
        {email, amount: amount * 100, callback_url: callBackUrl}, 
        {headers: paystackHeaders} )

        return response.data;

    } catch (error: any) {
        throw new Error(error?.response?.data?.message || 'Error initializing transaction');
        
    }
   
}

// verify transaction
export const verifyTransaction = async (reference:string) => {
    try {
        const response = await axios.get(`${PAYSTACK_BASE_URL}/transaction/verify/${reference}`, 
        {headers: paystackHeaders} )

        return response.data;
    } catch (error: any) {
        throw new Error(error?.response?.data?.message || 'Error verifying transaction');
    }
}