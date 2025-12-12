import { useState } from "react";

const App = () => {
  const [input, setInput] = useState("");

  const handleClick = (value) => {
    setInput(input + value);
  };

  const handleClear = () => {
    setInput("");
  };

  const handleBackspace = () => {
    setInput(input.slice(0, -1));
  };

  const handleEqual = () => {
    try {
      let expression = input;

      // Replace scientific functions with JS Math equivalents
      expression = expression
        .replace(/sin/gi, "Math.sin")
        .replace(/cos/gi, "Math.cos")
        .replace(/tan/gi, "Math.tan")
        .replace(/log/gi, "Math.log10")
        .replace(/ln/gi, "Math.log")
        .replace(/√/g, "Math.sqrt")
        .replace(/π/g, "Math.PI")
        .replace(/e/g, "Math.E")
        .replace(/x²/g, "**2");

      const result = eval(expression);
      setInput(result.toString());
    } catch {
      setInput("Error");
    }
  };

  return (
    <div className="calculator">
      <div className="display">{input || "0"}</div>

      <div className="buttons">

        {/* Scientific Buttons */}
        <button className="btn sci" onClick={() => handleClick("sin(")}>sin</button>
        <button className="btn sci" onClick={() => handleClick("cos(")}>cos</button>
        <button className="btn sci" onClick={() => handleClick("tan(")}>tan</button>
        <button className="btn sci" onClick={() => handleClick("log(")}>log</button>

        <button className="btn sci" onClick={() => handleClick("ln(")}>ln</button>
        <button className="btn sci" onClick={() => handleClick("√(")}>√</button>
        <button className="btn sci" onClick={() => handleClick("**2")}>x²</button>
        <button className="btn sci" onClick={() => handleClick("1/(")}>1/x</button>

        <button className="btn sci" onClick={() => handleClick("(")}>(</button>
        <button className="btn sci" onClick={() => handleClick(")")}>)</button>
        <button className="btn sci" onClick={() => handleClick("π")}>π</button>
        <button className="btn sci" onClick={() => handleClick("e")}>e</button>

        {/* Main Calculator */}
        <button className="btn clear" onClick={handleClear}>AC</button>
        <button className="btn" onClick={handleBackspace}>⌫</button>
        <button className="btn operator" onClick={() => handleClick("%")}>%</button>
        <button className="btn operator" onClick={() => handleClick("/")}>÷</button>

        <button className="btn" onClick={() => handleClick("7")}>7</button>
        <button className="btn" onClick={() => handleClick("8")}>8</button>
        <button className="btn" onClick={() => handleClick("9")}>9</button>
        <button className="btn operator" onClick={() => handleClick("*")}>×</button>

        <button className="btn" onClick={() => handleClick("4")}>4</button>
        <button className="btn" onClick={() => handleClick("5")}>5</button>
        <button className="btn" onClick={() => handleClick("6")}>6</button>
        <button className="btn operator" onClick={() => handleClick("-")}>−</button>

        <button className="btn" onClick={() => handleClick("1")}>1</button>
        <button className="btn" onClick={() => handleClick("2")}>2</button>
        <button className="btn" onClick={() => handleClick("3")}>3</button>
        <button className="btn operator" onClick={() => handleClick("+")}>+</button>

        <button className="btn zero" onClick={() => handleClick("0")}>0</button>
        <button className="btn" onClick={() => handleClick(".")}>.</button>
        <button className="btn equal" onClick={handleEqual}>=</button>
      </div>
    </div>
  );
};

export default App;
