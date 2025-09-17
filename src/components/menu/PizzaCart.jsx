import { useState } from "react";
import plus from "../../assets/pi.png";
import "./PizzaCart.css";

function PizzaCart({ e, i , addPiz})  {
  const [type, setType] = useState(0);
  const [size, setSize] = useState(0);
  const [price, setPrice] = useState(e.price);

  function handleclick() {
    const pizzaItem = {
      name: e.name,
      price: e.price,
      type: e.type[type],
      size: e.size[size],
     img: e.img,
    };
    addPiz(pizzaItem);
  }

  return (
    <>
     
        <div key={i} className="pizza">
          <img src={e.img} alt="fv" />
          <h3 className="pizza-name">{e.name}</h3>
          <div className="pizza-inner">
            <p className="type-block">
              {e.type.map((t, i) => (
                <span
                  onClick={() => setType(i)}
                  className={type == i ? "type-textA" : "type-text"}
                  key={i}
                >
                  {t}
                </span>
              ))}
            </p>
            <p className="type-block">
              {e.size.map((s, i) => (
                <span 
                onClick={() => {setSize(i), setPrice(e.price + i * 100)}}
                className={size == i ? "size-textA" : "size-text"}
                key={i}>
                  {s}
                </span>
              ))}
            </p>
          </div>
          <div>
            <span className="price-text">от {price} сом</span>
            <button onClick={() => handleclick()} className="button-add">
              <img src={plus} alt="" />
              Добавить <span>2</span>
            </button>
          </div>
        </div>

    </>
  );
}

export default PizzaCart;