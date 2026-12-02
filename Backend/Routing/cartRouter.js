var express = require("express");
var router = express.Router();
var {
  getCart,
  addToCart,
  increaseQty,
  decreaseQty,
  removeFromCart,
} = require("../Controller/cartController");
var { authMiddleware } = require('../Middleware/authMiddleware');
router.post("/",authMiddleware,getCart);
router.post("/add", authMiddleware, addToCart);
router.put("/increase/:id", authMiddleware, increaseQty);
router.put("/decrease/:id", authMiddleware, decreaseQty);
router.delete("/remove/:id", authMiddleware, removeFromCart);

module.exports = router;