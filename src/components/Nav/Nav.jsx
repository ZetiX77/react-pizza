import React, { useState } from "react";
import "./style.css";

const lists = ["Все", "vgwuej"];
const sort = ["популярности", "Цене", " Алфавиту"];

function Nav() {
  const [list, setList] = useState("Все");
  const [text, setText] = useState("поплярности");
  const [open, setOpen] = useState(false);

  return (
    <section className="nav">
      <div className="container nav-container">
        <ul className="nav-menu">
          {lists.map((e, i) => (
            <li
              onClick={() => setList(e)}
              className={list == e ? "nav-list-active" : "nav-list"}
              key={i}
            >
              {e}
            </li>
          ))}
        </ul>
        <div className="nav-sort">
          <span className="sort-text" onClick={() => setOpen(true)}>
            Сортировка:
          </span>
          <span className="sort-filter">{text}</span>
          <ul className={open ? "sort-open" : "none"}>
            {sort.map((e, i) => (
              <li
                key={i}
                className="sort-list"
                onClick={() => {
                  setText(e), setOpen(false);
                }}
              >
                {e}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export default Nav;
