const order= require('../models/order');
const user = require('../models/user');
const product= require('../models/product');

const getAdminStats= async(req,res)=>{
    try{
        const totalUsers=await user.countDocuments({role:'user'});
        const totalOrders=await order.countDocuments({});
        const totalProducts=await product.countDocuments({});
        const orders= await order.find({});
        const totalRevenueData= orders.reduce((acc,order)=>acc+order.totalPrice,0);
        res.status(200).json({
            totalUsers,
            totalOrders,
            totalProducts,
            totalRevenueData
        });
        
}
catch(error){
    res.status(500).json({message:'Server Error'});
}   
}
module.exports={getAdminStats};