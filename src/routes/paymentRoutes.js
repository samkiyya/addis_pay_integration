const express = require("express");
const {
  deposit,
  withdraw,
  getStatus,
} = require("../controllers/paymentController");
const validate = require("../middleware/validate");

const router = express.Router();

router.post("/deposit", validate.deposit, deposit);
router.post("/withdraw", validate.withdraw, withdraw);
router.get("/status", getStatus);

module.exports = router;
