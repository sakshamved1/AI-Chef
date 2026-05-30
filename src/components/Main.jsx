import { useState } from "react";

import generateGeminiContent from "../ai";

import Recipe from "./Recipe";

export default function Main({ darkMode }) {
  const [ingredient, setIngredient] = useState([
    "tomato",
    "potato",
    "onion",
    "Garlic",
  ]);

  const [showRecipe, setShowRecipe] = useState(false);

  async function getRecipe() {
    const generatedReceipe = await generateGeminiContent(ingredient);

    console.log(generatedReceipe);
  }

  function handleSubmit(event) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const inputValue = formData.get("input-field");

    setIngredient((prevIngredient) => [...prevIngredient, inputValue]);
    event.currentTarget.reset();
  }
  const ingredientList = ingredient.map((item) => <li key={item}>{item}</li>);

  return (
    // <div className="container">
    <div className={`container ${darkMode ? "dark" : "light"}`}>
      <form action="" className="form-fields" onSubmit={handleSubmit}>
        <input type="text" placeholder="e.g. oregano" name="input-field" />
        <button className={darkMode && "dark"} type="submit">+ Add Ingredient</button>
      </form>

      {ingredientList.length > 0 && (
        <div className="ingredient-container">
          <h2>Ingredient on hand :</h2>
          <ul>{ingredientList}</ul>
        </div>
      )}

      {ingredientList.length > 3 && (
        <div className="Recipe-container">
          <div className="recipe-text">
            <h3>Ready for Recipe</h3>
            <p>Generate a recipe based on your available ingredients.</p>
          </div>
          <button className="generate-btn" onClick={() => setShowRecipe(true)}>
            Generate Recipe
          </button>
        </div>
      )}

      {/* {showRecipe && ()} */}
      {showRecipe && <Recipe ingredients={ingredient} />}
    </div>
  );
}
