import "dotenv/config";
import express from "express";
import mongoose from "mongoose";
import swaggerUi from "swagger-ui-express";
import authRoutes from "./routes/authRoutes.js";
import openapi from "./docs/openapi.js";

const app = express();

// without this, req.body is empty when React sends JSON
app.use(express.json());

// the documentation page, where we can also try each API
app.use("/api/docs", swaggerUi.serve, swaggerUi.setup(openapi));

app.get("/api/health", (req, res) => res.json({ status: "ok" }));
app.use("/api/auth", authRoutes);

const PORT = process.env.PORT || 5001;

// connect first, so we never accept requests we can't save
mongoose
  .connect(process.env.MONGO_URI)
  .then(() =>
    app.listen(PORT, () =>
      console.log(
        `API running on ${PORT}, docs at http://localhost:${PORT}/api/docs`,
      ),
    ),
  )
  .catch((err) => {
    console.error("Database connection failed:", err.message);
    process.exit(1);
  });
