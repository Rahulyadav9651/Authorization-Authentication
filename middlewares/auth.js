

const jwt= require("jsonwebtoken");

require("dotenv").config();

exports.auth=(req,res,next)=>{
try{
// console.log("cookie",req.body.token);
// console.log("cookoe",req.cookies.token);
// console.log("header", req.header("AUthorization"));


const token= req.body.token|| req.cookies.token || req.header("Authorization").replace("Bearer","");


if(!token){
    return res.status(401).json({
        success:false,
        message:"Token Missing"
    })
}
//verify token
try{
    const decode= jwt.verify(token,process.env.JWT_SECRET);
    console.log(decode);
    req.user= decode;

} catch(error){
return res.status(401).json({
    success:false,
    message:'token is invalid',
});
}
next();

}catch(error){
return res.status(401).json({
    success:false,
    message:"Something went wrong, while verify token",
});
}

}

exports.isStudent= (req,res,next)=>{
try{
if(req.user.role!=="Student"){
return res.status(500).json({
    success:false,
    message:'This is a protected route for student'
});
    
}
next();
}

catch(error){
return res.status(500).json({
    success:false,
    message:"user role is not matching"
})

}

}

exports.isAdmin=(req, res,next)=>{
try{
    if(req.user.role!=="admin"){
        return res.status(401).json({
            success:false,
            message:"This is a protected route for admin",
        })
    }
next();
}
catch(error){
    return res.status(500).json({
        success:false,
        message:'user Role is not matching',
    })
}

}