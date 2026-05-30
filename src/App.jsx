import Header from "./components/Header";
import Main from "./components/Main";
import { useState } from "react";
function App() {
  const [darkMode, setDarkMode] = useState(false);

  if (darkMode) {
    document.documentElement.classList.add("dark");
  } else {
    document.documentElement.classList.remove("dark");
  }

  return (
    <>
      <Header darkMode={darkMode} setDarkMode={setDarkMode} />
      <Main darkMode={darkMode} />
    </>
  );
}

export default App;
