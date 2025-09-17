import React from 'react'
import pizza from "../../assets/logo.svg"
import cart from "../../assets/cart.svg"
import './style.css'
import { Link } from 'react-router-dom'

function Header() {
  return (
    <header className='header'>
        <div className='container header-container'>
            <a href='#' className='logo'>
                <img src={pizza} alt='рир' />
                <p className='logo-text'>
                    <h2 className='logo-title'>REACT PIZZA</h2>
                    <span className='logo-span'>самая вкусная пицца во вселенной</span>
                </p>
            </a>
            <Link className='button' to={'/card'}>
            <span>520c |</span>
            <span>
                <img src={cart} alt='' />
                3
            </span>
            </Link>
        </div>
    </header>
  )
}

export default Header