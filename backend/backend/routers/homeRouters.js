const express = require("express");
const router = express.Router();
const { addHome, getHomes } = require("../controllers/homeController");

router.post("/add", addHome);
router.get("/", getHomes);

module.exports = router;
