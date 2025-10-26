import mongoose,{Schema} from "mongoose";
import mongooseAggregatePaginate from "mongoose-aggregate-paginate-v2";
const videoSchema = new Schema({
title:{
    type:String,
    required:true,
    unique:true
},
description:{
    type:String,
    required:true,
},

url:{
type:String,
required:true
},
duration:{
    type:Number

},
thumbnail: {   // ✅ new field
      type: String,
      required: true
    },
views:{
    type:Number,
    default:0

},
public_id:{
    type:String
},

like:{
    type:Schema.Types.ObjectId,
    ref:"User",
}

},{timestamps:true})

videoSchema.plugin(mongooseAggregatePaginate)

export const  Video =mongoose.model("video",videoSchema);