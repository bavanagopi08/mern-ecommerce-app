import {useNavigate} from "react-router-dom";

function Cart({cart, setCart}) {

    const navigate=useNavigate();

    const removeFromCart=(indexToRemove)=> {
        const updatedCart=cart.filter(
            (_, index)=> index !== indexToRemove
        );
        setCart(updatedCart);
    };
    const totalPrice=cart.reduce(
        (total, item)=> total+item.price, 0
    );

    return (
        <div>
            <h1>Cart Page</h1>

            <button onClick={()=> navigate("/checkout")}>
                            Checkout
            </button>
                        

            <h2>Total Items: {cart.length}</h2>

            <h2>Total Price: {totalPrice}</h2>
            {
                cart.map((item, index)=> (
                    <div key={index}>

                        <h3>{item.name}</h3>

                        <p>{item.price}</p>

                        <button onClick={()=> removeFromCart(index)}>
                            Remove
                        </button>

                        <hr />
                    </div>

                ))
            }
        </div>
    );
}
export default Cart;