import { useContext } from "react";
import { ThemeContext } from "../contexts/ThemeContext";

const useTheme = () => {
//   const [isDark, setIsDark] = useContext(ThemeContext); it's returing an array so we directly pass it
  return useContext(ThemeContext)
};
export default useTheme;
