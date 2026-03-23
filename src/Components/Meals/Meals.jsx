import { use, useState } from "react";
import Meal from "../Meal/Meal";
import './Meals.css';
import Cart from "../Cart/Cart";
  import { ToastContainer, toast } from 'react-toastify';

const Meals = ({ foodResData }) => {
    const [cart, setCart] = useState([]);
    const handleCart=(food)=>{
        setCart([...cart, food]);
    }
    const handleOrder=()=>{
        setCart([]);
        toast.success("Order Confirmed!!!");
    }

    const data = use(foodResData);
    const foods = data.meals;
    // console.log(foods);
    return (
        <div className="parent">
            <div className="card-parent">
                {
                    foods.map(food => <Meal
                    key={food.idMeal}
                    food={food}
                    handleCart={handleCart}
                    ></Meal>)
                }
            </div>
            <div>
            <Cart cart={cart}></Cart>
            <button onClick={handleOrder}>Order</button>
            <ToastContainer />
            </div>
        </div>
    );
}

export default Meals;