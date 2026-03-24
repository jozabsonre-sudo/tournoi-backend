import express from "express";
import mongoose from "mongoose";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URL);

const matchSchema = new mongoose.Schema({
  sport: String,
  journee: Number,
  date: String,
  home: String,
  away: String,
  scoreHome: Number,
  scoreAway: Number,
  status: String,
  comments: [{ user: String, text: String }],
  mvpVotes: [{ user: String, name: String }]
});

const Match = mongoose.model("Match", matchSchema);

app.get("/matches", async (req, res) => {
  const matches = await Match.find();
  res.json(matches);
});

app.put("/match/:id", async (req, res) => {
  const { scoreHome, scoreAway } = req.body;
  await Match.findByIdAndUpdate(req.params.id, { scoreHome, scoreAway });
  res.send("OK");
});

app.post("/match/:id/validate", async (req, res) => {
  await Match.findByIdAndUpdate(req.params.id, { status: "done" });
  res.send("OK");
});

app.post("/match/:id/comment", async (req, res) => {
  const { user, text } = req.body;
  await Match.findByIdAndUpdate(req.params.id, {
    $push: { comments: { user, text } }
  });
  res.send("OK");
});

app.post("/match/:id/mvp", async (req, res) => {
  const { user, name } = req.body;
  await Match.findByIdAndUpdate(req.params.id, {
    $push: { mvpVotes: { user, name } }
  });
  res.send("OK");
});

app.listen(3000, () => console.log("Server running"));
