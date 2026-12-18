// 1. Initialise Express
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
const PORT = 5000;

// 2. JSON Middleware
app.use(express.json());

// 3. Enable CORS
app.use(cors({
    origin: ["http://localhost:3000"],
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH"]
}));

// 4. Connect to MongoDB
mongoose.connect("mongodb://localhost:27017/women-support-awareness-portal")
.then(() => {
    console.log("MongoDB connected successfully!");

    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
})
.catch(err => console.log(err));


// ================= ADMIN =================

// 5. Admin Login
app.post("/admin/login", (req, res) => {
    const { username, password } = req.body || {};

    if (username !== "admin" || password !== "admin123") {
        return res.status(401).json({ error: "Invalid username or password" });
    }

    res.json({ message: "Login successful" });
});


// ================= RESOURCE MANAGEMENT =================

// 6. Create Resource Schema
const resourceSchema = new mongoose.Schema({
    resourceId: {
        type: Number,
        required: true,
        unique: true
    },
    title: { type: String, required: true },
    category: { type: String, required: true },
    description: String,
    contact: String,
    link: String
}, {
    timestamps: true
});

// 7. Create Resource Model
const Resource = mongoose.model("Resource", resourceSchema);


// 8. Health Check
app.get("/", (req, res) => {
    res.send("Women Support Awareness Portal is running successfully with MongoDB.");
});


// 9. Add Resource
app.post("/resources", async (req, res) => {
    try {
        const result = await new Resource(req.body).save();
        res.status(201).json({ message: "Resource saved successfully", data: result });
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});


// 10. Fetch All Resources
app.get("/resources", async (req, res) => {
    try {
        res.json(await Resource.find());
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});


// 11. Fetch Resource by ID
app.get("/resources/:id", async (req, res) => {
    try {
        const resource = await Resource.findOne({ resourceId: Number(req.params.id) });

        if (!resource) {
            return res.status(404).json({ error: "Resource not found" });
        }

        res.json(resource);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});


// 12. Delete Resource by ID
app.delete("/resources/:id", async (req, res) => {
    try {
        const result = await Resource.findOneAndDelete({ resourceId: Number(req.params.id) });

        if (!result) {
            return res.status(404).json({ error: "Resource not found" });
        }

        res.json({ message: "Resource deleted successfully" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});


// 13. PATCH Resource by ID
app.patch("/resources/:id", async (req, res) => {
    try {
        const updatedResource = await Resource.findOneAndUpdate(
            { resourceId: Number(req.params.id) },
            { $set: req.body },
            { new: true, runValidators: true }
        );

        if (!updatedResource) {
            return res.status(404).json({ error: "Resource not found" });
        }

        res.json({ message: "Resource updated successfully", data: updatedResource });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});


// 14. Filter Resources by Category
// Example: /resourcesbyCategory?category=Legal
app.get("/resourcesbyCategory", async (req, res) => {
    try {
        const category = req.query.category;

        if (!category) {
            return res.status(400).json({ error: "Missing required query parameter: category" });
        }

        res.json(await Resource.find({ category: category }));
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});


// 15. Sort Resources by Created Date
// Example: /resourcesSort?sort=latest
app.get("/resourcesSort", async (req, res) => {
    try {
        const sort = req.query.sort;

        if (sort !== "latest" && sort !== "oldest") {
            return res.status(400).json({ error: "Use sort=latest or sort=oldest" });
        }

        res.json(await Resource.find().sort({ createdAt: sort === "latest" ? -1 : 1 }));
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});


// 16. Fetch Resource Count
app.get("/resourcesStats", async (req, res) => {
    try {
        res.json({ totalResources: await Resource.countDocuments() });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});


// 17. Limit Resources
// Example: /resourcesLimit?limit=3
app.get("/resourcesLimit", async (req, res) => {
    try {
        const limit = Number(req.query.limit) || 5;
        res.json(await Resource.find().limit(limit));
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});