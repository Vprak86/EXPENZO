const mongoose = require('mongoose');

const TrackerSchema = new mongoose.Schema({
    amount:{
        type: Number,
        required: true
    },
    description:{
        type: String,
        required: true,
    },
    dateTime:{
        type: String,
        required: true,
    }
},
    {timestamps:true}
)

const tracker = mongoose.model('tracker',TrackerSchema);
module.exports = tracker;