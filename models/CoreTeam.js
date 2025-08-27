import mongoose from "mongoose";

const coreTeamSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  role: {
    type: String,
    required: true
  },
  image: String,
  contact: String
}, { timestamps: true });

export default mongoose.model("CoreTeam", coreTeamSchema);
