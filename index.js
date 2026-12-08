const express = require("express");
const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const userModel = require("./Schema/userSchema");
const recipeModel = require("./Schema/recipeSchema");

// Creating a server using Express
const app = express();

app.use(express.json());


// RECIPE ENDPOINT

app.get("/recipes",async(req,res)=>{
    try{
        let data = await recipeModel.find();
        res.send(data);
    }
    catch(err){
        console.log(err);
        res.status(500).send({"message":"Error fetching recipes"});
    }
})


// REGISTER ENDPOINT

app.post("/register",async(req,res)=>{
    let userCred = req.body;

    try{
        let existingUser = await userModel.findOne({email:userCred.email});

        if(existingUser){
            return res.status(409).send({"message":"Email already registered"});
        }

        bcrypt.hash(userCred.password,10,async(err,hpass)=>{
            if(err){
                return res.status(500).send({"message":"Password hashing failed"});
            }

            try{
                userCred.password = hpass;

                let data = await userModel.create(userCred);

                res.status(201).send({"message":"User Created"});
            }
            catch(err){
                console.log(err);
                res.status(500).send({"message":"Registration failed"});
            }
        })
    }
    catch(err){
        console.log(err);
        res.status(500).send({"message":"Server Error"});
    }
})


// LOGIN ENDPOINT

app.post("/login",async(req,res)=>{
    let userCred = req.body;

    try{
        let data = await userModel.findOne({email:userCred.email});

        if(!data){
            return res.send({"message":"User not found"});
        }
        else{
            bcrypt.compare(userCred.password,data.password,(err,success)=>{
                if(err){
                    return res.status(500).send({"message":"Password verification failed"});
                }

                if(success){
                    jwt.sign({email:userCred.email}, "FoodieHub123", (err,token)=>{
                        if(token){
                            res.send({
                                "message":"User login success",
                                "Token":token
                            })
                        }
                        else{
                            res.send({"message":"Token not generated"});
                        }
                    })
                }
                else{
                    res.send({"message":"Incorrect Password"});
                }
            })
        }
    }
    catch(err){
        console.log(err);
        res.status(500).send({"message":"Server Error"});
    }
})


// CONNECTING TO DATABASE

mongoose.connect("mongodb://localhost:27017/FoodieHub")
.then(()=>{
    console.log("Connected to Database");
})
.catch((err)=>{
    console.log(err);
})


// PORT CONNECTION

app.listen(3000,()=>{
    console.log("Server is running on port 3000");
})