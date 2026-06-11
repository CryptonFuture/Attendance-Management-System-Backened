const Attendance = require("../models/AttendanceModel");
const QRCode = require("qrcode");

const checkIn = async (req, res) => {
  try {
    const { userId, method } = req.body;

    const today = new Date().toISOString().split("T")[0];

    const existing = await Attendance.findOne({ userId, date: today });

    if (existing) {
      return res.status(400).json({ message: "Already checked in today" });
    }

    const attendance = await Attendance.create({
      userId,
      date: today,
      checkIn: new Date(),
      method,
      status: "present"
    });

    res.json({ message: "Check-in successful", attendance });

  } catch (error) {
    console.log(error, 'error');
    
    res.status(500).json({ error: error.message });
  }
};

const checkOut = async (req, res) => {
  try {
    const { userId } = req.body;

    const today = new Date().toISOString().split("T")[0];

    const record = await Attendance.findOne({ userId, date: today });

    if (!record) {
      return res.status(404).json({ message: "No check-in found" });
    }

    record.checkOut = new Date();
    await record.save();

    res.json({ message: "Check-out successful", record });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const faceCheckIn = async (req, res) => {
  try {
    const { userId, image } = req.body;

    if (!userId || !image) {
      return res.status(400).json({
        message: "userId and image required",
      });
    }

    const attendance = await Attendance.create({
      userId,
      method: "face",
      image,
      type: "checkin",
    });

    res.status(201).json({
      message: "Face Check-in Success",
      data: attendance,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const faceCheckOut = async (req, res) => {
  try {
    const { userId, image } = req.body;

    if (!userId || !image) {
      return res.status(400).json({
        message: "userId and image required",
      });
    }

    const attendance = await Attendance.create({
      userId,
      method: "face",
      image,
      type: "checkout",
    });

    res.status(201).json({
      message: "Face Check-out Success",
      data: attendance,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const qrCheckIn = async (req, res) => {
  try {
    const { userId, qrData } = req.body;

    if (!userId || !qrData) {
      return res.status(400).json({
        message: "userId and qrData are required",
      });
    }

    const attendance = await Attendance.create({
      userId,
      method: "qrcode",
      qrData,
      type: "checkin",
    });

    res.status(201).json({
      message: "QR Check-in Success",
      data: attendance,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const qrCheckOut = async (req, res) => {
  try {
    const { userId, qrData } = req.body;

    if (!userId || !qrData) {
      return res.status(400).json({
        message: "userId and qrData are required",
      });
    }

    const attendance = await Attendance.create({
      userId,
      method: "qrcode",
      qrData,
      type: "checkout",
    });

    res.status(201).json({
      message: "QR Check-out Success",
      data: attendance,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};


module.exports = {
    checkIn,
    checkOut,
    faceCheckIn,
    faceCheckOut,
    qrCheckIn,
    qrCheckOut
}