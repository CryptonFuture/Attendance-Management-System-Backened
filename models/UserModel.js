const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: String,
  email: String,
  employeeId: String,
  password: String,

  thumbId: String, 
  faceId: String,     
  qrCode: String,

  role: {
    type: String,
    default: "employee"
  }
}, { timestamps: true });

module.exports = mongoose.model("User", userSchema);