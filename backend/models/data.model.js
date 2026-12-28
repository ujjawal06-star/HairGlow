import {Schema,model} from "mongoose";
const productSchema = new Schema({
    h:{
        type:String,
        required:true
    },
    price:{
        type:String,
        required:true
    },
    l1:{
        type:String,
        required:true
    },
    l2:{
        type:String,
        required:true
    },
    l3:{
        type:String,
        required:true
    },
    l4:{
        type:String,
        required:true
    },
    l5:{
        type:String,
        required:true
    }
},{
    timestamps:true
});

const Admin = model("Admin",productSchema);
export {Admin};