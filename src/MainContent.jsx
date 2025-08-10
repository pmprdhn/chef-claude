import React from "react"
import ClaudeRecipe from "./ClaudeRecipe"
import IngredientList from "./IngredientList"

import { getRecipeFromMistral } from "./ai"


export default function MainContent() {
  

  const [ingredient, setIngredient] = React.useState([])


  const [recipe, setRecipe] = React.useState("")

  function addIngredient(formData) {

    const newIngredient = formData.get("ingredient");
    setIngredient((ingredients) => {
      console.log([...ingredients, newIngredient]);
      return [...ingredients, newIngredient]
    })

  }

  async function getRecipe() {

    const recipeMarkdown= await getRecipeFromMistral(ingredient)

    setRecipe(recipeMarkdown);
  }

  return (
    <main>
      <form action={addIngredient} className="add-ingredient-form">
        <input type="text" placeholder="e.g. oregano" aria-label="Add ingrdient" name="ingredient" />
        <button>+Add Ingredient</button>
      </form>
      {ingredient.length > 0 ? <IngredientList ingredient={ingredient}  getRecipe={getRecipe}/>: null}

      {recipe && <ClaudeRecipe aiRecipe={recipe}/>}
    </main>


  );
}