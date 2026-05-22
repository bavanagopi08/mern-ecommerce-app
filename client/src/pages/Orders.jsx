import { useEffect, useState} from "react";
import axios from "axios";

function Orders() {
    const [orders, setOrders]=useState([]);

    useEffect(()=> {
        fetchOrders();
    }, []);
    const fetchOrders=async() => {
        try {
            const res=await axios.get(
                "http://localhost:5000/api/orders"
            );


            setOrders(res.data);

        }catch(error) {
            console.log(error);
        }
    };

    return(
        <div>
            <h1>Order History</h1>
            
            {
                orders.map((order)=> (

                    <div key={order._id}>
                        
                        <h3>Total: {order.totalAmount}</h3>

                        <p>Status: {order.status}</p>
                    
                        <hr />

                    </div>
                ))
            }
        </div>
    );
}
export default Orders;