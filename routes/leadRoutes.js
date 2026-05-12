const express = require("express");

const router = express.Router();

const leadController = require("../controllers/leadController");

router.get("/test",(req,res)=>{
    res.json({
        message:"Lead route working"
    });
});

router.post("/lead", leadController.createLead);

router.post("/chat", leadController.chatWithAI);

module.exports = router;