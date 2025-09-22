const Ingredient = ({ingredients, removeFromBurger, key}) => {

   return (
      <li key={index}>{ingredient.name}
      <button onClick={() => removeFromBurger(key)}>X</button>
      </li>
      
   )
}

export default Ingredient;