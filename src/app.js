import express from "express";
import cors from "cors";
import pokemonRoutes from "./routes/pokemon.routes.js";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/pokemons", pokemonRoutes);

export default app;
