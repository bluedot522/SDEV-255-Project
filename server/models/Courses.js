const mongoose = require("mongoose");

const courseSchema = new mongoose.Schema({
    number: { type: String, required: true },
    name: { type: String, required: true },
    description: { type: String, required: true },
    instructor: { type: String, required: true },
    credits: { type: Number, required: true }
});

const CourseModel = mongoose.model("courses", courseSchema);

module.exports = CourseModel;