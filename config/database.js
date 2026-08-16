const mongoose= require("mongoose");
require("dotenv").config();

exports.connect=()=>{
    mongoose.connect(process.env.MONGODB_URL,{

    })
.then(()=>{console.log("DB COnnect successfully")})
.catch((err)=>{
    console.log("DB Not connected");
    console.error(err);
    process.exit(1);
});

}