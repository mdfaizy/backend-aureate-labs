import mongoose from "mongoose";

const abilitySchema = new mongoose.Schema(
  {
    pokemonId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Pokemon",
      required: true,
    },
    ability: String,
    type: String,
    damage: Number,
    status: { type: String, default: "active" },
  },
  { timestamps: true }
);

export default mongoose.model("Ability", abilitySchema);
