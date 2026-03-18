import React, { use } from "react";
import SingleCard from "../../SingleFood/SingleCard";

const Foodsection = ({ foodDataRes }) => {
  const data = use(foodDataRes);
  const foods = data.meals;
  // console.log(foods);
  return (
    <section className="bg-linear-90 to-pink-300 from-purple-400">
      <div className="grid grid-cols-4 gap-5">
        {

          foods.map(food=><SingleCard food = {food}></SingleCard>)
        }
      </div>
    </section>
  );
};

export default Foodsection;
