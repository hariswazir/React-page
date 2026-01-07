import React from 'react'
import ProductImage from './ProductImage'
import ProductButton from './ProductButton'

function Project() {
  return (
    <>
    <div className="page">
      <div className="card">
        <ProductImage/>

        <div className="content">
          <span className="category">PERFUME</span>

          <h1>
            Gabrielle <br />
            Essence Eau <br />
            De Parfum
          </h1>

          <p>
            A floral, solar and voluptuous interpretation composed by
            Olivier Polge, Perfumer-Creator for the House of CHANEL.
          </p>

          <div className="price">
            <span className="new">$149.99</span>
            <span className="old">$169.99</span>
          </div>

          <ProductButton />
        </div>
      </div>
    </div>
    </>
  )
}

export default Project