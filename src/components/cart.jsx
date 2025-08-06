import React, {useEffect, useState} from 'react';
import '../styles/cart.css'

const Cart = () =>{
    const [cartItems, setCartItems] = useState([]);

    useEffect(()=>{
        const items = JSON.parse(localStorage.getItem('cart')) || [];
        setCartItems(items);
    }, [])

    const handleRemove = (index) =>{
        const updatedCart = [...cartItems];
        updatedCart.splice(index, 1);
        localStorage.setItem('cart', JSON.stringify(updatedCart));
        setCartItems(updatedCart);
    };

    return(
        <div className='cart-container'>
            <h1>Your Cart</h1>
            {cartItems.length === 0? (
                <p>Your cart is empty</p>
            ): (
                <ul className='cart-list'>
                    {cartItems.map((item, index)=>(
                        <li key={index} className='cart-item'>
                            <img src={item.image} alt={item.title} className='cart-image' />
                            <div>
                                <p>{item.title}</p>
                                <p>N{item.price}</p>
                            </div>
                            <button className='remove-button' onClick={()=>handleRemove(index)}>Remove</button>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    )
}

export default Cart;