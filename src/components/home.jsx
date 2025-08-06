import React, {useEffect, useState} from 'react';
import '../styles/home.css'
import ProductCard from './products';

const Home =()=>{
    const [products, setProducts] = useState([]);
    const [search, setSearch] = useState('');
    const [filtered, setfiltered]= useState([]);



    useEffect(()=>{
        fetch('https://fakestoreapi.com/products')
        .then(res => res.json())
        .then(data =>{
            setProducts(data);
            setfiltered(data);
        })
    }, [])

    useEffect(()=>{
        const filteredData = products.filter(p =>
            p.title.toLowerCase().includes(search.toLowerCase())
        );
        setfiltered(filteredData);
    }, [search, products]);
return(
    <div className='home-container'>
        <h1 className='home-title'>Shop Out products</h1>
        <input type="text" placeholder='search products'
        value={search}
        onChange={(e)=> setSearch(e.target.value)}
        className='search-input'
        
        />
        <div className='product-grid'>
            {filtered.map(product =>(
                <ProductCard key={product.id} product={product}/>
            ))}
        </div>

    </div>
)
}

export default Home;