import {
  BrowserRouter as Router,
  Route,
  Routes,
  BrowserRouter,
} from "react-router-dom";

import { useState } from "react";
import HomePage from "./page/HomePage";
import CardPage from "./page/CardPage";

function App() {
  const [pizza, setPizza] = useState([]);

  function addPizza(e) {
    setPizza((prev) => [...prev, e]);
  }

  console.log(pizza);

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<HomePage addPizz={addPizza}/>} />
          <Route path="/card" element={<CardPage data={pizza}/>} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
