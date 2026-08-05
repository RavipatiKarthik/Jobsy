const mongoose = require("mongoose");

const jobSchema = new mongoose.Schema({

    company: {
        type: String,
        required: true
    },

    title: {
        type: String,
        required: true
    },

    type: {
        type: String,
        required: true
    },

    category: {
        type: String,
        required: true
    },

    hours: {
        type: String,
        required: true
    },

    salary: {
        type: String,
        required: true
    },

    address: {
        type: String,
        required: true
    },

    createdAt: {
        type: Date,
        default: Date.now
    }

});

module.exports = mongoose.model("Job", jobSchema);