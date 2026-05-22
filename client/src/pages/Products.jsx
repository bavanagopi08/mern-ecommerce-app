import { useEffect, useState} from "react";
import axios from "axios";

function Products({cart, setCart}) {

    
    const [products, setProducts]=useState([]);

    useEffect(()=> {
        fetchProducts();
    }, []);
    const fetchProducts=async() => {
        try {
            const res=await axios.get(
                "http://localhost:5000/api/products"
            );


            setProducts(res.data);

        }catch(error) {
            console.log(error);
        }
    };
    const addToCart=(product)=> {
        setCart((prev)=> {
            const updated=[...prev, product];
            localStorage.setItem("cart", JSON.stringify(updated));
            return updated;
        });

    };

    return(
        <div>
            <h1>Products</h1>
            
            <h2>Cart Items: {cart.length}</h2>
            {
                products.map((product)=> (
                    <div key={product._id}>
                        <h2>{product.name}</h2>
                        <p>{product.price}</p>
                        <p>{product.description}</p>
                        <button onClick={()=> addToCart(product)}>Add To Cart</button>
                        
                        <hr />
                    </div>
                ))
            }
        </div>
    );
}
export default Products;