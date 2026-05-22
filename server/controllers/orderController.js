const Order=require("../models/Order");
exports.createOrder=async(req, res)=> {
    try {
        const {items, totalAmount} = req.body;

        const order=await Order.create({
            items, 
            totalAmount
        });
        res.status(201).json({
            message: "Order placed", order
        });
    }catch(error) {
        console.log(error);
        res.status(500).json({
            message: error.message
        });
    }
};

exports.getOrders=async(req, res) => {
    try {
        const orders=await Order.find();

        res.status(200).json(orders);
    }catch(error) {
        console.log(error);
        res.status(500).json({
            message: error.message
        });
    }
};