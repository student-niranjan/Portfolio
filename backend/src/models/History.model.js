// models/history.model.js
import mongoose from "mongoose";

const historySchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },
  action: {
    type: String,
    enum: ["VISITED_PROFILE", "CREATED_PROFILE"],
    required: true
  },
  timestamp: {
    type: Date,
    default: Date.now
  }
});

export const History = mongoose.model("History", historySchema);
