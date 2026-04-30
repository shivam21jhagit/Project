const express = require("express");
const Train = require("../models/train");

const router = express.Router();

function isAuth(req, res, next) {
    if (req.isAuthenticated()) return next();
    res.redirect("/login");
}

// Show all
router.get("/", isAuth, async (req, res) => {
    const trains = await Train.find();
    res.render("train", { trains });
});

// Create
router.post("/", isAuth, async (req, res) => {
    const { trainName, time, seatsLeft } = req.body;
    await Train.create({ trainName, time, seatsLeft });
    res.redirect("/train");
});

// Read one
router.get("/:id", isAuth, async (req, res) => {
    const train = await Train.findById(req.params.id);
    res.render("train_show", { train });
});

// Update (except trainName)
router.post("/:id", isAuth, async (req, res) => {
    const { time, seatsLeft } = req.body;
    await Train.findByIdAndUpdate(req.params.id, { time, seatsLeft });
    res.redirect(`/train/${req.params.id}`);
});

// Delete
router.get("/:id/delete", isAuth, async (req, res) => {
    await Train.findByIdAndDelete(req.params.id);
    res.redirect("/train");
});

module.exports = router;