const mongoose = require("mongoose");

let recipeSchema = mongoose.Schema({
    title:{
        type:String,
        required:[true,"Title is required"],
        minlength:[3,"Atleast 3 characters needed"]
    },
    description:{
        type:String,
        required:[true,"Description is required"]
    },
    ingredients:{
        type:[String],
        required:[true,"Ingredients are required"]
    },
    steps:{
        type:[String],
        required:[true,"Cooking instructions are required"]
    },
    category:{
        type:String,
        required:[true,"Category is required"],
        enum:["Breakfast","Lunch","Dinner","Desserts","Snacks"]
    },
    createdBy:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Users"
    }
},{timestamps:true})

let recipeModel = mongoose.model("Recipes",recipeSchema);

module.exports = recipeModel;