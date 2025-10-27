const mongoose = require("mongoose");
const Schema = mongoose.Schema;


// define the Schema (the structure of the article)
const usrSchema = new Schema({
  FirstName: String,
  LastName:String,
  Email:String,
  Telephone:String,
  Age:Number,
  Country:String,
  Gender:String,
},
{ timestamps: true }

);

// Create a model based on that schema
const User = mongoose.model("customer", usrSchema);

// export the model
module.exports = User












