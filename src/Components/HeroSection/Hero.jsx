import React from "react";
import HeroImg from "../../assets/Rectangle 10.png";

const Hero = () => {
  return (
    <div>
      <section className="bg-linear-90 to-pink-300 from-purple-400">
        <div className="flex justify-between items-center gap-8 py-3 w-11/12 mx-auto">
          <div className="hero-left">
            <img className="rounded-3xl w-full" src={HeroImg} alt="Hero Image" />
          </div>
          <div className="hero-right space-y-3">
            <h1 className="text-3xl font-semibold">Are You Omnivorous ?</h1>
            <p>
              Lorem ipsum dolor sit amet consectetur, adipisicing elit.
              Obcaecati iusto tempore voluptate ea, aut nobis labore .
            </p>
            <button className="btn btn-primary">Order</button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Hero;
