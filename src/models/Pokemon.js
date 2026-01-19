import mongoose from "mongoose";

const pokemonSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, unique: true },
    image: { type: String },
    status: { type: String, default: "active" },
  },
  { timestamps: true }
);

export default mongoose.model("Pokemon", pokemonSchema);
