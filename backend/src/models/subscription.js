import  mongoose,{Schema} from "mongoose";
const subcribeSchema = new  Schema({
    subcriber:{
        type:Schema.Types.ObjectId,//one who siubcring
        ref:"User"
    },
    channel:{
         type:Schema.Types.ObjectId,//one who subcring
        ref:"User"

    }

},
{timestamps:true
});

export  const subcribe = mongoose.model("subcribe",subcribeSchema);