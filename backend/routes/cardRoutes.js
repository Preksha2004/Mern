import express from "express";
import { Card } from "../models/cards.js";
const router=express.Router();
router.post('/',async (request,response)=>
    {
    try{ 
        if(
            !request.body.title||
            !request.body.description ||
            !request.body.imgSrc
        ) {return response.status(400).send({message:'Send all required fields'}
     );
    }
    const newCard={
        title:request.body.title,
        description:request.body.description,
        imgSrc:request.body.imgSrc,
    };
    const card=await Card.create(newCard);
    return response.status(201).send(card)
    }
    catch(error){
    console.log(error.message);
    response.status(500).send({message:error.message});
    }
    });
    router.get('/',async (request,response)=>
        {
        try{ 
            const card=await Card.find({});
            response.status(200).json({
                count:card.length,
                data:card
            })
        }
        catch(error){
            console.log(error.message);
            response.status(500).send({message:error.message});
        }
    });



    export default router;
    