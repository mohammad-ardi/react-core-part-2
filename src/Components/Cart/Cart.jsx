const Cart = ({cart}) => {
    return ( 
        <div>
            <h1>Cart</h1>
            {
                cart.map(food=> <h3 key={food.idMeal}>{food.strMeal}</h3>)
            }
        </div>
     );
}
 
export default Cart;