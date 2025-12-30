import Header from "./components/Header.jsx";
import { Outlet } from "react-router-dom";
import { ThemeProvider } from "./contexts/ThemeContext.jsx";
import "./App.css";

const App = () => {

  return (
    <ThemeProvider >
      <Header />
      <Outlet />
    </ThemeProvider>
  );
};
export default App;
