// ThemeButton.tsx
import { useContext } from "react";

import { ThemeContext } from "./ThemeContext";

const ThemeButton = () => {
  const context = useContext(ThemeContext);

  if (!context) return null; // safeguard if context is null

  return (
    <button onClick={context.toggleTheme}>
      Current Theme: {context.theme}
    </button>
  );
};

export default ThemeButton;
