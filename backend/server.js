import "dotenv/config";
import express from "express";
import mongoose from "mongoose";

const app = express();

// Without this, req.body is empty when React sends JSON
app.use(express.json());

// Quick check that the API is alive before blaming the frontend
app.get("/api/health", (req, res) => res.json({ status: "ok" }));

const PORT = process.env.PORT || 5001;

// Connect first, so we never accept requests we can't save
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => app.listen(PORT, () => console.log(`API running on ${PORT}`)))
  .catch((err) => {
    console.error("Database connection failed:", err.message);
    process.exit(1);
  });
