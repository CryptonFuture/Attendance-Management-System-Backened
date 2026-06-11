const express = require("express");
const router = express.Router();

const { checkIn, checkOut, faceCheckIn, faceCheckOut, qrCheckIn, qrCheckOut } = require("../controllers/AttendanceController");

router.post("/checkin", checkIn);
router.post("/checkout", checkOut);
router.post("/face/checkin", faceCheckIn);
router.post("/face/checkout", faceCheckOut);
router.post("/qr/qrCheckIn", qrCheckIn);
router.post("/qr/qrCheckOut", qrCheckOut);

module.exports = router;