import { plantes,categoryDiv,category } from "./state.js"


    const categories = plantes.value.filter((plante,index)=> index==plantes.value.findIndex((plt)=>plt.category==plante.category))


const categoriesArray = categories.map(cat=>cat.category)



export function addCategories(){

    const div=document.createElement("div")
    
    div.textContent="hello world tachfine"
    categoryDiv.insertBefore(div,category)

    
}