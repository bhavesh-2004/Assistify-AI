import bcrypt, { hash } from "bcrypt"
import JWT from "jsonwebtoken"
import User from "../models/user.js"
import {inngest} from "../inngest/client.js"


export const signup = async(req, res) => {

 const {email, password, skills = [] } = req.body

 try{
   const hashed = bcrypt.hash(password, 10)
   User.create({email, password :
     hashed, skills})

     //fire inngest event

     await inngest.send({
        name : "user/signup",
        data : {
            email
        }
     });

     JWT.sign(
        {_id: user_id, role: User.role},
        process.env.JWT_SECRET
     );

     res.json({user, token})

 }
 catch(error){

    res.status(500).json({error: "Signup Failed",
        details: error.message
     })
 }

}