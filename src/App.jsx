import { Suspense } from "react";
import "./App.css";
import Foodsection from "./Components/Foodsection/Foodsection";
import Navigation from "./Components/Header/Navigation";
import Hero from "./Components/HeroSection/Hero";

const foodDataRes = fetch(
  "https://www.themealdb.com/api/json/v1/1/search.php?f=a",
).then((res) => res.json());

function App() {
  return (
    <>
      <Navigation></Navigation>
      <Hero></Hero>
      <Suspense fallback= {<span className="loading loading-ring loading-xl"></span>}>
        <Foodsection foodDataRes = {foodDataRes}></Foodsection>
      </Suspense>
    </>
  );
}

export default App;
