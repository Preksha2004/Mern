import mongoose from "mongoose";

const cardSchema=mongoose.Schema(
    {
        imgSrc:{
            type:String,
            required:true,
        },
        title:{
            type:String,
            required:true,
        },
        description:{
            type:String,
            required:true,
        }
    },
    {
        timestamps:true,
    }
);
export const Card = mongoose.model('Card', cardSchema); 
