const IngredientList = ({ ingredients, addToBurger }) => {
  return (
    <ul>
      {ingredients.map((ingredient, index) => (
          <li key={index} style={{ backgroundColor: ingredient.color }}>
            {ingredient.name}
            <button type="button" onClick={() => addToBurger(ingredient)}>+</button>
          </li>
      ))}
    </ul>
  );
};

export default IngredientList;
