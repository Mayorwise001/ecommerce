import React from 'react'
import '../styles/products.css'

const ProductCard = ({product})=>{
    const handleAddToCart = ()=>{
        let cart = JSON.parse(localStorage.getItem('cart')) || [];
        cart.push({...product, quantity: 1});
        localStorage.setItem('cart', JSON.stringify(cart));
        alert('Added to cart');
    };

    return(
        <div className='product-card'>
            <img src={product.image} alt={product.title} className='product-image' />
            <h2 className='product-title'>{product.title}</h2>
            <p className='product-price'>N{product.price}</p>
            <button className='add-button' onClick={handleAddToCart}>Add to cart</button>
        </div>
    )
}
        
export default ProductCard;