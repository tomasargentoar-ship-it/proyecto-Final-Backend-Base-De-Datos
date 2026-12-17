import bcrypt from "bcryptjs";
import { Request, Response } from "express";
import { sendResponse } from "./response";
import { userModel} from "./userModel";
import jwt from "jsonwebtoken";
import { GameModel } from "./gameModel";

export const registerUser = async (req: Request, res: Response) => {
    
    try{

        const existingUser = await userModel.findOne({Email:req.body.Email, Name:req.body.Name})

        const hash = await bcrypt.hash(req.body.password,10);

    if(req.body.Email === null || req.body.password === null || req.body.Name === null){

        return sendResponse(res,204,false,"All fields are required",null);

    }    

    if(!/^[a-zA-Z ]+$/.test(req.body.Name)){

        return sendResponse(res,400,false,"Please enter a valid name",null);

    }

    if(req.body.Name.length < 3 || req.body.Name.length > 50 || req.body.password.length < 6 || req.body.Email.length > 80){

        return sendResponse(res,400,false,"this text is very long",null);

    }

    if (existingUser){

        return sendResponse(res,400,false,"Credencials already exists",null);

    }


    if(!req.body.Email.includes("@")){

        return sendResponse(res,400,false,"Please enter a valid email address",null);
    
    }
     
        const registraUser =await userModel.create({

            Name:req.body.Name,
            Email:req.body.Email,
            password:hash

        });

        sendResponse(res,200,true,"User is created",registraUser)
   
    }

    catch(error){

        sendResponse(res,400,false,"Error creating user",error);
        console.error(error)

    }

}

export const loginUser = async ( req: Request, res: Response ) => {

    try{

        if(!req.body.Email || !req.body.password){

        return sendResponse(res,404,false,"Need credentials",null);

    }

    const logeaUser = await userModel.findOne({Email:req.body.Email});

    if(!logeaUser){

        return sendResponse(res,404, false, "User not found", null)

    }

    const userExists = await bcrypt.compare(req.body.password, logeaUser.password);
    
    if(userExists === true){
     
        jwt.sign({id:logeaUser._id},process.env.JWT_SECRET as string,{expiresIn:"1h"},(err,token)=>{
           if(err){
            return sendResponse(res,400,false,"Error generating token", err);
           }
           else{
            return sendResponse(res,200,true,"User logged in successfully",{token});
           }
        })

    }

    if(userExists === false){

        return sendResponse(res,404,false,"invalid credentials",null);

    }


}

    catch(error){

        sendResponse(res,400,false,"Error logging in user",error);
        console.error(error)

    }

}

export const userDelete = async (req:Request,res:Response) => {

    try{

    await GameModel.deleteMany({});

    const user =await userModel.findByIdAndDelete(req.params.id);

    if(!user){

    return sendResponse(res,404,false,"User not found",null)

    }
    
    sendResponse(res,200,true,"User delete with success",null);

    }
    catch(error){

    sendResponse(res,500,false,"error date base",error);
    console.error(error);    

    }
}