const express = require("express");
const router = express.Router();
const path = require("path");

const basePath = path.join(__dirname, "../templates");

router.get("/createUser", (req, res) => {
    res.sendFile(`${basePath}/login.html`);
});

router.post("/saveUser", (req, res) => {
    const name = req.body.name;
    const email = req.body.email;
    const message = req.body.message;

    console.log(`${name}\n ${email} \n ${message}`);

    res.sendFile(`${basePath}/`);
});

module.exports = router;