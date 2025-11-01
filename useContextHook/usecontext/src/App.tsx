

import { ThemeProvider } from "./ThemeProvider";
import ThemeButton from "./ThemeButton";

const App = () => {
  return (
    <ThemeProvider>
      <div style={{ padding: "2rem" }}>
        <h2>Context API with TypeScript</h2>
        <ThemeButton />
      </div>
    </ThemeProvider>
  );
};

export default App;
