const BurgerStack = ({stack, removeFromBurger}) => {
  return <ul>
      {stack.map((ingredient, index)=> (
         <div key={index} style={{ backgroundColor: ingredient.color }}>
         <li>
            {ingredient.name}
            <button type="button" onClick={() => removeFromBurger(index)}>X</button>
         </li>
         </div>
      ))}
   </ul>;
};



export default BurgerStack;
