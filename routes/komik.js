const express = require("express");
const router = express.Router();
const komikController = require("../controllers/komikController");

router.get("/", komikController.getAll);
router.post("/", komikController.create);

module.exports = router;
