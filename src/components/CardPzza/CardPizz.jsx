import React from "react";

export default function CardPizz({ data }) {
  return (
    <div className="container">
      <main className="card-list">
        <p>
          <h1>Корзина</h1>
          <button>Очистить корзину</button>
        </p>
        <div>
          {data.map((e)=>(
            <img src={e.img}/>
          ))}
        </div>
        <p>
          <span>Всего пицц 3 штуки</span>
          <span>Сумма заказа</span>
        </p>
        <div>
          <button></button>
          <button></button>
        </div>
      </main>
    </div>
  );
}