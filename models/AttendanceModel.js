// const mongoose = require("mongoose");

// const attendanceSchema = new mongoose.Schema({
//   userId: {
//     type: mongoose.Schema.Types.ObjectId,
//     ref: "User"
//   },

//   date: {
//     type: String,
//     required: true
//   },

//   checkIn: Date,
//   checkOut: Date,

//   method: {
//     type: String,
//     enum: ["face", "thumb", "idcard", "qrcode"],
//     required: true
//   },

//   status: {
//     type: String,
//     enum: ["present", "absent", "late"],
//     default: "present"
//   }
// }, { timestamps: true });

// module.exports = mongoose.model("Attendance", attendanceSchema);

// models/Attendance.js

const mongoose = require("mongoose");

const attendanceSchema = new mongoose.Schema(
  {
    userId: {
      type: String,
      required: true,
    },
    method: {
      type: String,
      enum: ["face", "thumb", "idcard", "qrcode"],
      required: true,
    },
    image: String,

    type: {
      type: String,
      enum: ["checkin", "checkout"],
      required: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Attendance", attendanceSchema);