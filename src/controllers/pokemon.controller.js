import Pokemon from "../models/Pokemon.js";

/*CREATE*/
export const createPokemon = async (req, res) => {
  try {
    const { name, image, status } = req.body;

    // ✅ Validation FIRST
    if (!name) {
      return res.status(400).json({ message: "Name is required" });
    }

    const pokemon = await Pokemon.create({
      name,
      image,
      status,
    });

    return res.status(201).json(pokemon);
  } catch (err) {
    // ✅ Duplicate key error
    if (err.code === 11000) {
      return res.status(409).json({ message: "Pokemon already exists" });
    }
    return res.status(500).json({ message: err.message });
  }
};

/*SEARCH BY NAME  */
export const getPokemonByName = async (req, res) => {
  try {
    const { name } = req.query;

    if (!name) {
      return res.status(400).json({ message: "Name query is required" });
    }

    const pokemon = await Pokemon.findOne({
      name: { $regex: `^${name}$`, $options: "i" },
    });

    if (!pokemon) {
      return res.status(404).json({ message: "Pokemon not found" });
    }

    return res.json(pokemon);
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

/*GET ALL*/
export const getAllPokemons = async (req, res) => {
  try {
    const pokemons = await Pokemon.find();
    return res.json(pokemons);
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

/* UPDATE*/
export const updatePokemon = async (req, res) => {
  try {
    const pokemon = await Pokemon.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!pokemon) {
      return res.status(404).json({ message: "Pokemon not found" });
    }

    return res.json(pokemon);
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

/* DELETE*/
export const deletePokemon = async (req, res) => {
  try {
    const pokemon = await Pokemon.findByIdAndDelete(req.params.id);

    if (!pokemon) {
      return res.status(404).json({ message: "Pokemon not found" });
    }

    return res.json({ message: "Pokemon deleted successfully" });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};
