const express = require("express");
const router = express.Router();
const { 
    signup, 
    signin,
    getAllUsers,
    getUsersbyId,
    updateUsersbyId,
    deleteUserbyId,
    getUserCart,
  addToCart,
  removeFromCart,
  clearCart,
} = require("../Controllers/UserController");
const { protect, authorize } = require("../middlewares/auth");

// ==================== ROUTES ====================

// @route   POST /api/users/signup
// @desc    Register a new user
router.post("/signup", signup);
router.post("/signin", signin);

// ✅ specific routes FIRST
router.get("/getAllUsers", protect, authorize("admin"), getAllUsers);

router.get("/:id",protect,authorize("admin", "customer"), getUsersbyId);
router.put("/:id",protect,authorize("admin", "customer"), updateUsersbyId);
router.delete("/:id",protect,authorize("admin"), deleteUserbyId);

// ==================== CART ROUTES ====================
router.get("/:id/cart", protect, authorize("customer", "admin"), getUserCart);
router.post("/:id/cart", protect, authorize("customer", "admin"), addToCart);
router.delete("/:id/cart/:productId", protect, authorize("customer", "admin"), removeFromCart);
router.delete("/:id/cart", protect, authorize("customer", "admin"), clearCart);


module.exports = router;
