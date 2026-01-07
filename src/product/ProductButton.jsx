import React from 'react'
import { AiOutlineShoppingCart } from "react-icons/ai";

function ProductButton() {
  return (
    <>
    <button className='btn'>
        <span>
            <AiOutlineShoppingCart />
        </span>
          Add to cart
    </button>
    </>
  )
}

export default ProductButton