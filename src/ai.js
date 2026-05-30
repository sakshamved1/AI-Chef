import { GoogleGenAI } from "@google/genai";
const GEMINI_API_KEY = import.meta.env.VITE_GEMINI_API_KEY;

const ai = new GoogleGenAI({
  apiKey: GEMINI_API_KEY,
});

export default async function generateGeminiContent(ingredientList) {
  const ingredientString = ingredientList.join(", ");

  const defaultPrompt = `
    You are an assistant that receives a list of ingredients and suggests a recipe.

    Format your response in markdown.
    `;


    const finalPrompt = `${defaultPrompt} I have these ingredients: ${ingredientString} Suggest a recipe`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: finalPrompt,
    })

    console.log(response);

    return response.text;
    


}
