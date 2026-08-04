const express = require("express");
const auth = require('../middleware/auth.middleware')
const router = express.Router();

const {
  register,
  login,
  // profile
} = require("../controllers/auth.controller");

router.post("/register", register);

router.post("/login", login);

router.get("/profile", auth, (req, res) => {
  res.json({
    user: req.user,
  });
});

module.exports = router;
