import React from "react";

const SingleCard = ({ food }) => {
  console.log(food);
  return (
    <section>
      <div className="shadow-xl rounded-2xl p-4">
        <img className="w-full rounded-2xl" src={food.strMealThumb} alt="" />
        <h2>{food.strMeal}</h2>
      </div>
    </section>
  );
};

export default SingleCard;
