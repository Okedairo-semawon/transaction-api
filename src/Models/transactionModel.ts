import { ITransaction} from "../types/models/index.js";
import mongoose, { Schema } from "mongoose";

const transactiionSchema: Schema = new Schema<ITransaction>(
    {
        userId: {type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true},
        amount: {type: Number, required: true},
        type: {type: String, enum: ['credit', 'debit'], required: true},
        description: {type: String, },
        status: {type: String, enum: ['pending', 'completed', 'failed'], required: true},
        referenceId: {type: String, unique: true, sparse: true},

    }, {timestamps: true}
)

export const Transaction = mongoose.model<ITransaction>('Transaction', transactiionSchema);