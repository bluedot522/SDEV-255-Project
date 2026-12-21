const mongoose = require("mongoose")

mongoose
  .connect("mongodb+srv://sdev255:password255@sdev255.bfxlax9.mongodb.net/Courses")
  .then(async () => {
    const collection = mongoose.connection.collection("courses")
  })
  .catch((error) => console.error("MongoDB connection failed:", error))

module.exports = mongoose