const mongoose = require('mongoose');

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'A product must have a name'],
      trim: true,
      maxlength: [100, 'Product name cannot exceed 100 characters']
    },
    description: {
      type: String,
      required: [true, 'A product must have a description'],
      trim: true
    },
    price: {
      type: Number,
      required: [true, 'A product must have a price'],
      min: [0, 'Price cannot be a negative value']
    },
    stock: {
      type: Number,
      required: [true, 'Product stock count is required'],
      min: [0, 'Stock cannot be less than 0'],
      default: 0
    },
    category: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'category', // This links directly to the Category model we just made
      required: [true, 'A product must belong to a category']
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model('Product', productSchema);