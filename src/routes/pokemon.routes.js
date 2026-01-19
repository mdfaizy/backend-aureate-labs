import express from "express";
import { createPokemon, getPokemonByName ,getAllPokemons,updatePokemon,deletePokemon} from "../controllers/pokemon.controller.js";

const router = express.Router();

router.post("/", createPokemon);
router.get("/", getPokemonByName);
router.get("/all", getAllPokemons);
router.put("/:id", updatePokemon);
router.delete("/:id", deletePokemon);

export default router;
