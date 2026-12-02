

const url = './plants.json'


async function getData(){
    const response = await fetch(url)
    const data = await response.json()
    return data.plants

}



main()

const plantesCards=document.getElementById("plantesCards")
const references =document.getElementById("references")
const stock= document.getElementById("stock")
const total=document.getElementById("total")
const ajoutPlanteBtn=document.getElementById("ajoutPlante")
const ajoutPlanteDialog = document.getElementById("ajoutPlanteDialog")
const closeDialog=document.getElementById("closeDialog")

let plantes = [];

async function main(){
    plantes = await getData()
    
    afficherPlantes(plantes)
    dashboard(plantes)

    ajoutPlanteBtn.addEventListener("click",()=>{
        ajoutPlanteDialog.showModal()
    })

    closeDialog.addEventListener("click",()=>{
        ajoutPlanteDialog.close()
    })

    formAjout.addEventListener("submit",(event)=>{
        event.preventDefault()
        console.log(event.currentTarget.pname.value)
        ajoutPlante(event)
        afficherPlantes(plantes)
        formAjout.reset()
        ajoutPlanteDialog.close()
    })
}

function validation(event){
    try{

    }catch(error){

    }
}

function isNotEmpty(event,str){
    if(str=="pname"){
        if(event.currentTarget.pname.value == 0){
            throw new Error("")
        }
    }
    
}

function ajoutPlante(event){
    let plante = {
      "id": crypto.randomUUID(),
      "name": event.currentTarget.pname.value,
      "scientificName": event.currentTarget.scientificName.value,
      "category": event.currentTarget.category.value,
      "exposition": event.currentTarget.exposition.value,
      "watering": event.currentTarget.watering.value,
      "quantity": Number(event.currentTarget.quantity.value),
      "price": Number(event.currentTarget.price.value),
      "image": event.currentTarget.image.value
    }

    plantes.push(plante)
    console.log(plantes)
}

function dashboard(plantes){
    references.textContent=`${getReference(plantes)}`
    stock.textContent=`${getQuantity(plantes)}`
    total.textContent=`${getTotal(plantes)} DH`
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

function afficherPlantes(plantes){
    plantesCards.textContent=""
    plantes.forEach((plante)=>{
        plantesCards.appendChild(planteCard(plante))
    })
}

function deletePlante(event){
    const id = event.currentTarget.dataset.supprimer
    console.log("---------")
    console.log(plantes)
    
}

function planteCard(plante){
    const div1 = document.createElement("div")
    div1.setAttribute("class","max-w-sm rounded overflow-hidden shadow-lg")
    const div2 = document.createElement("img")
    div2.setAttribute("class","w-full")
    div2.setAttribute("alt",`${plante.name}`)
    div2.setAttribute("src",`${plante.image}`)
    const div3 = document.createElement("div")
    div3.setAttribute("class","px-6 py-4")
    const div4=document.createElement("div")
    div4.setAttribute("class","font-bold text-2xl mb-2")
    div4.textContent=`${plante.name}`
    const div5=document.createElement("span")
    div5.setAttribute("class","text-gray-700 text-left")
    const div6=document.createElement("p")
    div6.textContent=`Nom scientifique : ${plante.scientificName}`
    const div7=document.createElement("p")
    div7.textContent=`Catégorie : ${plante.category}`
    const div8=document.createElement("p")
    div8.textContent=`Exposition : ${plante.exposition}`
    const div9=document.createElement("p")
    div9.textContent=`Arrosage : ${plante.watering}`
    const div10=document.createElement("p")
    div10.textContent=`Quantité :${plante.quantity}`
    const div11=document.createElement("p")
    div11.textContent=`Prix : ${plante.price}`
    const supprimer=document.createElement("button")
    supprimer.setAttribute("class","bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-4 rounded")
    supprimer.setAttribute("data-supprimer",`${plante.id}`)
    supprimer.textContent="Supprimer"
    supprimer.addEventListener('click',deletePlante)


    if(plante.quantity<=5){
        div5.append(stockCritique())
    }


    div1.append(div2,div3)
    div3.append(div4,div5)
    div5.append(div6,div7,div8,div9,div10,div11,supprimer)


    return div1
}

function stockCritique(){
    let stock = document.createElement("span")
    stock.setAttribute("class","inline-block bg-red-200 rounded-full px-3 py-1 text-sm font-semibold text-red-700 mr-2 mb-2")
    stock.textContent="Stock critique"
    return stock
}
