import generateGeminiContent from "../ai";
import { useState, useEffect } from "react";
import ReactMarkdown from "react-markdown";

export default function Recipe({ ingredients }) {
  const [recipe, setRecipe] = useState("");

  useEffect(() => {
    async function getRecipe() {
      const generatedReceipe = await generateGeminiContent(ingredients);
      setRecipe(generatedReceipe);
    }
    getRecipe();
  }, [ingredients]);

  if (!recipe) {
    return (
      <section className="recipe-skeleton">
        <div className="skeleton title"></div>
        <div className="skeleton line"></div>
        <div className="skeleton line"></div>
        <div className="skeleton line short"></div>
      </section>
    );
  }

  return (
    <div className="recipe-container">
      <h2>Suggested Recipe:</h2>
      <ReactMarkdown>{recipe}</ReactMarkdown>
    </div>
  );
}
