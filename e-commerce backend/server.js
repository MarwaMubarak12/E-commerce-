require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());

const authRoutes = require('./routes/auth.route');
const productRoutes = require('./routes/products.route');
const cartRoutes = require('./routes/cart.route'); 
const userRoute = require('./routes/user.route'); 
const categoryRoutes = require('./routes/category.route');
const orderRoutes = require('./routes/order.route');


app.use('/api/v1/auth', authRoutes); 
app.use('/api/v1/products', productRoutes);
app.use('/api/v1/cart', cartRoutes);
app.use('/api/v1/users', userRoute); 
app.use('/api/v1/categories', categoryRoutes);
app.use('/api/v1/orders', orderRoutes);
app.use('/uploads', express.static('uploads'));

mongoose.connect(process.env.CONNECTION_STRING)
    .then(() => console.log('Connected to DB successfully!'))
    .catch((err) => console.error('Database connection error:', err));


    const PORT = process.env.PORT;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

