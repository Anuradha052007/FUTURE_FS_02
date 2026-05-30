const express = require("express");
const router = express.Router();

router.get("/", (req, res) => {
  res.send("Lead Routes Working");
});

module.exports = router;