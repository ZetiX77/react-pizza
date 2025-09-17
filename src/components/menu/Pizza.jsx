import React from "react";
import "./pizza.css";
import pizza from "../../assets/image 2.svg";
import PizzaCart from "./PizzaCart";

const pizzas = [
  {
    name: "Чизбургер-пицца",
    price: 395,
    img: pizza,
    size: ["26", "30", "40"],
    type: ["тонкое", "традиционное"],
  },
  {
    name: "Чизбургер-пицца",
    price: 395,
    img: pizza,
    size: ["26", "30", "40"],
    type: ["тонкое", "традиционное"],
  },
  {
    name: "Чизбургер-пицца",
    price: 395,
    img: pizza,
    size: ["26", "30", "40"],
    type: ["тонкое", "традиционное"],
  },
  {
    name: "Чизбургер-пицца",
    price: 395,
    img: pizza,
    size: ["26", "30", "40"],
    type: ["тонкое", "традиционное"],
  },
  {
    name: "Чизбургер-пицца",
    price: 395,
    img: pizza,
    size: ["26", "30", "40"],
    type: ["тонкое", "традиционное"],
  },
  {
    name: "Чизбургер-пицца",
    price: 395,
    img: pizza,
    size: ["26", "30", "40"],
    type: ["тонкое", "традиционное"],
  },
  {
    name: "Чизбургер-пицца",
    price: 395,
    img: pizza,
    size: ["26", "30", "40"],
    type: ["тонкое", "традиционное"],
  },
  {
    name: "Чизбургер-пицца",
    price: 395,
    img: pizza,
    size: ["26", "30", "40"],
    type: ["тонкое", "традиционное"],
  },
];

function Pizza({addPizz}) {
  return (
    <section className="pizza">
      <div className="container 
      pizza-container">
        <h2 className="pizza-title">все пиццы</h2>
        <main className="pizza-menu">
          {pizzas.map((e, i) => <PizzaCart e = {e} i={i} addPiz={addPizz}/> )}
          
        </main>
      </div>
    </section>
  );
}

export default Pizza;
