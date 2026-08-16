const mongoose = require('mongoose');
const { Schema } = mongoose;

const airSchema = new Schema({
    title: String,
    description: String,

    image: [{ 
        filename: String, 
        url: String 
    }],

    price: Number,
    location: String,
    country: String,
});

const Air = mongoose.model('Air', airSchema);

module.exports = Air;