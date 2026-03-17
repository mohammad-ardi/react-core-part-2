import './Cart.css';
const Cart = ({cart}) => {
    return ( 
        <div className="cart-parent">
            <h1>Cart</h1>
            {
                cart.map(food=> <h3 key={food.idMeal}>{food.strMeal}</h3>)
            }
        </div>
     );
}
 
export default Cart;