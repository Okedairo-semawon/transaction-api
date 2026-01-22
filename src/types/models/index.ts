import { Document, Schema, Types } from "mongoose";

export interface ITransaction extends Document {
    userId: Types.ObjectId;
    amount: number;
    type: 'credit' | 'debit';
    referenceId?: string;
    description?: string;
    status: 'pending' | 'completed' | 'failed';
    createdAt: Date;
    updatedAt: Date;

}