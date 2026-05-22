import axios from "axios";

function Checkout () {

    const token=localStorage.getItem("token");

    if(!token) {
        window.location.href="/login";
    }

     const cart=
   JSON.parse(localStorage.getItem("cart")) || [];

   console.log("Cart:", cart);


    const totalPrice=cart.reduce(
        (total, item)=> {
            return total+(Number(item.price) || 0);
    }, 0);


    const placeOrder=async()=> {

        try {
            const res=await axios.post(
                "http://localhost:5000/api/orders",
                {
                    items: cart,
                    totalAmount: totalPrice,
                    token: token
                }
            );
            alert("Order Placed Successfully");

            console.log(res.data);

            localStorage.removeItem("cart");

        }catch(error) {
            console.log(error);

        }
    };
    return (
        <div>

            <h1>Checkout Page</h1>

            <h2>Total Items: {cart.length}</h2>

            <h2>Total Price: {totalPrice}</h2>

            <button onClick={placeOrder}>
                Place Order
            </button>
        </div>
    );
}
export default Checkout;