const express = require("express");
const cors = require("cors");
const multer = require("multer");
const Joi = require("joi");
const mongoose = require("mongoose");
require("dotenv").config();
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.static("public"));
app.use(express.json());
app.use(cors());

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, "./public/images/");
    },
    filename: (req, file, cb) => {
        cb(null, file.originalname);
    },
});

const upload = multer({ storage: storage });

mongoose
    .connect(process.env.MONGODB_URI)
    .then(() => {
        console.log("connected to mongodb");
    })
    .catch((error) => {
        console.log("couldn't connect to mongodb", error);
    });

const assetSchema = new mongoose.Schema({
    name: String,
    img_name: String,
    category: String,
    risk: String,
    typical_return: String,
    liquidity: String,
    description: String
});

const Asset = mongoose.model("Asset", assetSchema);

app.get("/api/assets", async (req, res) => {
    const assets = await Asset.find();
    res.send(assets);
});

app.get("/api/assets/:id", async (req, res) => {
    const asset = await Asset.findById(req.params.id);

    if (!asset) {
        res.status(404).send("The asset class with that id was not found");
        return;
    }

    res.send(asset);
});

app.post("/api/assets", upload.single("img"), async (req, res) => {
    const result = validateAsset(req.body);

    if (result.error) {
        console.log("Error in validation");
        res.status(400).send(result.error.details[0].message);
        return;
    }

    if (!req.file) {
        res.status(400).send("An image is required");
        return;
    }

    const asset = new Asset({
        name: req.body.name,
        img_name: req.file.filename,
        category: req.body.category,
        risk: req.body.risk,
        typical_return: req.body.typical_return,
        liquidity: req.body.liquidity,
        description: req.body.description
    });

    const newAsset = await asset.save();

    res.status(200).send(newAsset);
});

app.put("/api/assets/:id", upload.single("img"), async (req, res) => {
    const result = validateAsset(req.body);

    if (result.error) {
        console.log("Error in validation");
        res.status(400).send(result.error.details[0].message);
        return;
    }

    const fieldsToUpdate = {
        name: req.body.name,
        category: req.body.category,
        risk: req.body.risk,
        typical_return: req.body.typical_return,
        liquidity: req.body.liquidity,
        description: req.body.description
    };

    //only change the picture if a new one was uploaded
    if (req.file) {
        fieldsToUpdate.img_name = req.file.filename;
    }

    await Asset.updateOne({ _id: req.params.id }, fieldsToUpdate);

    const asset = await Asset.findById(req.params.id);

    if (!asset) {
        res.status(404).send("The asset class with that id was not found");
        return;
    }

    res.status(200).send(asset);
});

app.delete("/api/assets/:id", async (req, res) => {
    const asset = await Asset.findByIdAndDelete(req.params.id);

    if (!asset) {
        res.status(404).send("The asset class with that id was not found");
        return;
    }

    res.status(200).send(asset);
});

const validateAsset = (asset) => {
    const schema = Joi.object({
        _id: Joi.allow(""),
        name: Joi.string().min(3).max(40).required(),
        category: Joi.string().min(3).max(40).required(),
        risk: Joi.string().min(3).max(20).required(),
        typical_return: Joi.string().min(2).max(20).required(),
        liquidity: Joi.string().min(3).max(20).required(),
        description: Joi.string().min(10).max(300).required()
    });

    return schema.validate(asset);
};

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
