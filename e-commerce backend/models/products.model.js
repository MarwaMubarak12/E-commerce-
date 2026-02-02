const mongoose =require('mongoose');
  const slugify = require('slugify');
const productSchema =new mongoose.Schema({
  name:{
    type:String,
    required:true
  },
  slug: { type: String, lowercase: true, unique: true },
  price:{
    type:Number,
    required:true
  },
  description:{
    type:String,
    required:true
  },
  category: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Category', 
    required: true
},
  countInStock:{
    type:Number, 
    required: true
  },
  imageUrl:{
    type:String,
    required:true
  },
  dateAdded:{
    type:Date,
    default:Date.now
  },
  isDeleted :{type:Boolean, default:false},
  isActive :{type:Boolean, default:true},
  isAvailable :{type:Boolean, default:true},
  isSeasonal :{type:Boolean,required:true}
},
{timestamps: true
});


productSchema.pre('save', function(next) {
    if (!this.isModified('name')) return next();
    this.slug = slugify(this.name, { lower: true, strict: true });
    next;
});


module.exports = mongoose.model('Product', productSchema);