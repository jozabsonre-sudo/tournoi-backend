import mongoose from "mongoose";
import Match from "./server.js";

mongoose.connect(process.env.MONGO_URL);

console.log("Seed script prêt (à compléter si besoin).");
