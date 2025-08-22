// const mongoose=require("mongoose");
// const {Schema}=mongoose;
// const personSchema=new mongoose.Schema({
// name:{
//     type:String,
//     require:true
// },
// email:{
//     type:String,
//     // required:true,
    
// },
// date:{
//     type:Date,
//     default:Date.now
// }
// ,
// Gender:{
//     type:String
// },
// identification:{
//     type:String 
// },
// nationality:{
//     type:String
// },
// height:{
//     type:mongoose.Schema.Types.Decimal128 
// }
// ,Date_missing:{
//     type:Date
// },
// address:{
//     type:String,
// },
// adhaar_number:{
//     type:String,
//     unique:true
// },
// image:{
//     data:Buffer,
//     contentType:String
// },
// phonenumber:{
//     type:Number
// }
// })
// const person=mongoose.model("person",personSchema);
// person.createIndexes();
// module.exports=person;


const mongoose = require("mongoose");
const { Schema } = mongoose;

const personSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        // required: true,
    },
    date: {
        type: Date,
        default: Date.now
    },
    Gender: {
        type: String
    },
    identification: {
        type: String
    },
    nationality: {
        type: String
    },
    height: {
        type: mongoose.Schema.Types.Decimal128
    },
    Date_missing: {
        type: Date
    },
    address: {
        type: String,
    },
    adhaar_number: {
        type: String,
        unique: true // keep this for ensuring no duplicate Aadhaar numbers
    },
    image: {
        data: Buffer,
        contentType: String
    },
    phonenumber: {
        type: Number
    }
}, {
    autoIndex: false // disable automatic index creation here
});

// Removed: person.createIndexes();
const person = mongoose.model("person", personSchema);
module.exports = person;
