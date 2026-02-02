const mongoose = require('mongoose');
const orderSchema = new mongoose.Schema({
    user: { 
        type: mongoose.Schema.Types.ObjectId, 
        ref: 'User', 
        required: true 
    },
    products: [{
        product: { 
            type: mongoose.Schema.Types.ObjectId, 
            ref: 'Product',
            required: true
        },
        quantity: { 
            type: Number, 
            default: 1 
        },
        price: { 
            type: Number, 
            required: true 
        } 
    }],
    status: {
        type: String,
        enum: ['pending', 'prepare', 'final prepare', 'shipped', 'received', 'refused', 'refunded'],
        default: 'pending'
    },
    totalPrice: { 
        type: Number, 
        required: true 
    },
    address: { type: String, required: true },
    phone: { type: String, required: true },
    
    
    paymentMethod: { 
    type: String, 
    default: 'COD' 
},
isPaid: { 
    type: Boolean, 
    default: false 
},
    paidAt: { type: Date },
    
    deliveredAt: { type: Date },
    shippedAt: { type: Date },
    refundedAt: { type: Date }

}, { timestamps: true });


module.exports = mongoose.model('Order', orderSchema);