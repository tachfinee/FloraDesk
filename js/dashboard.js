
const references =document.getElementById("references")
const stock= document.getElementById("stock")
const total=document.getElementById("total")

export function dashboard(plantes){
    references.textContent=""
    stock.textContent=""
    total.textContent=""
    references.textContent=`${getReference(plantes.value)}`
    stock.textContent=`${getQuantity(plantes.value)}`
    total.textContent=`${getTotal(plantes.value)} DH`
}

function getReference(plantes){
    return plantes.filter(plante=>plante.quantity!=0).length
}
function getQuantity(plantes){
    return plantes.reduce((acc,plante)=>acc+plante.quantity,0)
}

function getTotal(plantes){
    return plantes.reduce((acc,plante)=>acc+plante.quantity*plante.price,0)
}