import mongoose from "mongoose";

const eventSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  description: String,
  category: String,
  type: {
    type: String,
    enum: ["solo", "group"],
    required: true
  },
  maxTeamSize: {
    type: Number,
    default: 1
  },
  date: {
    type: Date,
    required: true
  },
  location: String,
  registeredUsers: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User"
    }
  ]
}, { timestamps: true });

export default mongoose.model("Event", eventSchema);
