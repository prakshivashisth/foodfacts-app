function FoodCard({ product }) {

  const {
    strMeal,
    strCategory,
    strMealThumb,
  } = product;

  return (
    <div className="food-card">

      <h2>
        {strMeal ? strMeal : "Unknown Meal"}
      </h2>

      <p>
        Category: {strCategory ? strCategory : "Unknown"}
      </p>

      <img
        src={
          strMealThumb
            ? strMealThumb
            : "https://via.placeholder.com/100"
        }
        alt={strMeal}
      />

    </div>
  );
}

export default FoodCard;