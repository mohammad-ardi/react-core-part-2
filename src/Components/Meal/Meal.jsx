import './Meal.css';

const Meal = ({ food,handleCart }) => {
    // console.log(food);
    return (
        <div className="card">
            <img src={food.strMealThumb} alt="" />
            <h3>{food.strMeal}</h3>
            <button onClick={()=>{handleCart(food)}}>Add to Cart</button>
        </div>
    );
}

export default Meal;