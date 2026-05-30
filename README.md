# 🍳 AI Chef

AI Chef is a React application that generates recipes based on the ingredients you have available. Simply add ingredients, click **Generate Recipe**, and let Google's Gemini AI suggest a recipe for you.

---

## 🚀 Features

- Add ingredients dynamically
- Generate recipes using Google Gemini AI
- Render AI responses in Markdown
- Clean and responsive UI
- Loading state while recipe is being generated

---

## 🛠️ Built With

- React
- Vite
- Google Gemini API (`@google/genai`)
- React Markdown

---

## 📂 Project Structure

```text
src/
│
├── components/
│   ├── Main.jsx
│   ├── Recipe.jsx
│
├── ai.js
├── App.jsx
└── main.jsx
```

---

## ⚙️ Installation

Clone the repository:

```bash
git clone <your-repository-url>
```

Move into the project directory:

```bash
cd AI-chef
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

---

## 🔑 Environment Variables

Create a `.env` file in the root of the project:

```env
VITE_GEMINI_API_KEY=your_api_key_here
```

You can obtain a Gemini API key from:

https://aistudio.google.com/

---

## 📦 Dependencies

Install Gemini SDK:

```bash
npm install @google/genai
```

Install React Markdown:

```bash
npm install react-markdown
```

---

## 💡 How It Works

1. User enters ingredients.
2. Ingredients are stored in React state.
3. Clicking **Generate Recipe** sends the ingredient list to Gemini.
4. Gemini generates a recipe in Markdown format.
5. The response is rendered using React Markdown.

---

## 📸 Example

Input:

```text
Chicken, Tomato, Onion, Oregano
```

Output:

```md
# Herb Chicken Skillet

## Ingredients
- Chicken
- Tomato
- Onion
- Oregano

## Instructions
1. Heat oil in a pan.
2. Cook chicken until golden.
3. Add vegetables and seasonings.
4. Simmer and serve.
```

---

## 🎯 Future Improvements

- Recipe history
- Save favorite recipes
- Dark mode
- Copy recipe button
- Download recipe as PDF
- Ingredient suggestions
- Recipe images

---

## 👨‍💻 Author

Built while learning React and API integration through Scrimba and personal practice projects.

---