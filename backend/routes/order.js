const express = require("express");
const { orderController } = require("../controllers/orderController");
const router = express.Router();
//const {createOrder} = router.get("");

router.route("/order").post(orderController);
module.exports = router;