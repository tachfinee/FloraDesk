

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
const search=document.getElementById("search")
const filterCategory=document.getElementById("filterCategory")
const sort=document.getElementById("sort")

let pname = document.getElementById("pname")
let scientificName = document.getElementById("scientificName")
let category = document.getElementById("category")
let exposition = document.getElementById("exposition")
let watering = document.getElementById("watering")
let quantity = document.getElementById("quantity")
let price = document.getElementById("price")



const idInput = document.getElementById("idInput")


 

let plantes = [];

let planteUpdate

async function main(){
    plantes = await getData()
    
    afficherPlantes(plantes)
    dashboard(plantes)

    ajoutPlanteBtn.addEventListener("click",()=>{
        ajoutPlanteDialog.showModal()
    })

    closeDialog.addEventListener("click",()=>{
        formAjout.reset()
        viderChamp()
        ajoutPlanteDialog.close()
    })

    formAjout.addEventListener("submit",(event)=>{
        event.preventDefault()


        if(validation(event)){
            if(formAjout.id.value){
                updateFormNewValues(formAjout)
                formAjout.id.value=null
            }else{
                ajoutPlante(event)
            }
            viderChamp()
            formAjout.reset()
            afficherPlantes(plantes)
            ajoutPlanteDialog.close()


        }

        
        

    })

    plantesCards.addEventListener("click",deleteUpdateEvent)

}



function deleteUpdateEvent(event){
        const idSupprimer = event.target.dataset.supprimer
        const idModifier = event.target.dataset.modifier
        if(idSupprimer){
        


        Swal.fire({
            title: "Êtes-vous sûr ?",
            text: "Voulez-vous vraiment supprimer cet élément !",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Supprimer",
            cancelButtonText:"Annuler"
            
        })
        .then((result) => {
            
            if (result.isConfirmed) {
                Swal.fire({
                title: "Supprimé!",
                text: "Votre élément a été supprimé.",
                icon: "success"
            })
            deletePlante(idSupprimer)
        }
        
        });



            
        }
        if(idModifier){
            updatePlante(idModifier)
        }
        


}


function validation(event){


    let valide=true

    if (event.currentTarget.pname.value == ""){
        
        pname.textContent="Ce champ ne peut pas être vide"
        valide=false
    }
    if (event.currentTarget.scientificName.value == ""){
        
        scientificName.textContent="Ce champ ne peut pas être vide"
        valide=false
    }
    if (event.currentTarget.category.value == ""){
        
        category.textContent="Ce champ ne peut pas être vide"
        valide=false
    }
    if (event.currentTarget.exposition.value == ""){
        
        exposition.textContent="Ce champ ne peut pas être vide"
        valide=false
    }
    if (event.currentTarget.watering.value == ""){
        
        watering.textContent="Ce champ ne peut pas être vide"
        valide=false
    }
    if (event.currentTarget.quantity.value == ""){
        
        quantity.textContent="Ce champ ne peut pas être vide"
        valide=false
    }else if(Number(event.currentTarget.quantity.value) < 0){
        quantity.textContent="La quantité doit être supérieur à zéro"
        valide=false
    }
    if (event.currentTarget.price.value == ""){
        
        price.textContent="Ce champ ne peut pas être vide"
        valide=false
    }else if(Number(event.currentTarget.price.value) < 0){
        price.textContent="La quantité doit être supérieur à zéro"
        valide=false
    }

   
    return valide
    
    
}



function viderChamp(){
    pname.textContent=""
    scientificName.textContent=""
    category.textContent=""
    exposition.textContent=""
    watering.textContent=""
    quantity.textContent=""
    price.textContent=""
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

function deletePlante(id){
    
    plantes.splice(plantes.findIndex((plante)=>plante.id==id),1)
    afficherPlantes(plantes)
    
}

function updatePlante(id){

    let planteUpdate = plantes.find((plante)=>plante.id == id)

    updateForm(planteUpdate)
    afficherPlantes(plantes)

}

function updateForm(planteUpdate){
    ajoutPlanteDialog.showModal()

    formAjout.pname.value=planteUpdate.name
    formAjout.scientificName.value=planteUpdate.scientificName
    formAjout.category.value=planteUpdate.category
    formAjout.exposition.value=planteUpdate.exposition
    formAjout.watering.value=planteUpdate.watering
    formAjout.quantity.value=planteUpdate.quantity
    formAjout.price.value=planteUpdate.price
    formAjout.image.value=planteUpdate.image
    formAjout.id.value=planteUpdate.id


}

function updateFormNewValues(formAjout){

    let planteUpdate = plantes.find((plante)=>plante.id == formAjout.id.value)

    

    planteUpdate.name=formAjout.pname.value
    
    planteUpdate.scientificName=formAjout.scientificName.value
    
    planteUpdate.category=formAjout.category.value
    
    planteUpdate.exposition=formAjout.exposition.value
    
    planteUpdate.watering=formAjout.watering.value
    
    planteUpdate.quantity=formAjout.quantity.value
    
    planteUpdate.price=formAjout.price.value
    
    planteUpdate.image=formAjout.image.value    

    
    
}

function planteCard(plante){
    const div1 = document.createElement("div")
    div1.setAttribute("class","max-w-sm rounded overflow-hidden shadow-lg")
    const div2 = document.createElement("img")
    div2.setAttribute("class","w-full h-48")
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
    supprimer.setAttribute("class","bg-red-500 hover:bg-red-700 text-white font-bold m-2 py-2 px-4 rounded")
    supprimer.setAttribute("data-supprimer",`${plante.id}`)
    supprimer.textContent="Supprimer"
    const modifier=document.createElement("button")
    modifier.className="bg-blue-500 hover:bg-blue-700 text-white font-bold m-2 py-2 px-4 rounded"
    modifier.setAttribute("data-modifier",`${plante.id}`)
    modifier.textContent="Modifier"


    if(plante.quantity<=5){
        div5.append(stockCritique())
    }


    div1.append(div2,div3)
    div3.append(div4,div5)
    div5.append(div6,div7,div8,div9,div10,div11,supprimer,modifier)


    return div1
}

function stockCritique(){
    let stock = document.createElement("span")
    stock.setAttribute("class","inline-block bg-red-200 rounded-full px-3 py-1 text-sm font-semibold text-red-700 mr-2 mb-2")
    stock.textContent="Stock critique"
    return stock
}

search.addEventListener("input",(e)=>{
    
    const searchedPlantes = plantes.filter(plante=>plante.name.toUpperCase().includes(e.target.value.toUpperCase()) || plante.scientificName.toUpperCase().includes(e.target.value.toUpperCase()))
    
    
    if(searchedPlantes.length == 0){
        emptyState()
        return
    }
    afficherPlantes(searchedPlantes)
})

function emptyState(){
    plantesCards.textContent=''
    span = document.createElement("span")
    span.className="text-[#839D99] text-lg"
    span.textContent="Aucun résultat trouvé"
    plantesCards.appendChild(span)
}

filterCategory.addEventListener("input",(e)=>{

    let searchedPlantes
    if(e.target.value ==="choix"){
         searchedPlantes=plantes
    }else{
         searchedPlantes = plantes.filter(plante => plante.category === e.target.value)
    }
    
    afficherPlantes(searchedPlantes)

})

sort.addEventListener("input",(e)=>{

    let sortdePlantes
switch (e.target.value) {
  case "nomAz":
    sortdePlantes=sortAz()
    break
  case "nomZa":
    sortdePlantes=sortZa()
    break
  case "prixCroissant":
    sortdePlantes=sortPrixCroissant()
    break
  case "prixDeroissant":
    sortdePlantes=sortPrixDecroissant()
    break
  case "quantite":
    sortdePlantes=sortQuantity()
    break
  default:
    sortdePlantes=plantes
}

afficherPlantes(sortdePlantes)
    
})

function sortAz(){

    const sortdePlantes = [...plantes].sort((a,b)=> {
            if(a.name.toUpperCase()<b.name.toUpperCase()){
                return -1
            }
            if(a.name.toUpperCase()>b.name.toUpperCase()){
                return 1
            } 
            return 0
        })
    return sortdePlantes
}

function sortZa(){

    const sortdePlantes = [...plantes].sort((a,b)=> {
            if(a.name.toUpperCase()<b.name.toUpperCase()){
                return 1
            }
            if(a.name.toUpperCase()>b.name.toUpperCase()){
                return -1
            } 
            return 0
        })
        return sortdePlantes
}

function sortPrixCroissant(){
    const sortdePlantes = [...plantes].sort((a, b) => a.price - b.price);
    return sortdePlantes
}

function sortPrixDecroissant(){
    const sortdePlantes = [...plantes].sort((a, b) => b.price - a.price);
    return sortdePlantes
}

function sortQuantity(){
    const sortdePlantes = [...plantes].sort((a, b) => b.quantity - a.quantity);
    return sortdePlantes
}

const apiCoo = "https://geocoding-api.open-meteo.com/v1/"

const apiTemp ="https://api.open-meteo.com/v1/forecast?"

async function getCoordinates(city){

    try {

        
        const response = await fetch(`${apiCoo}search?name=${city}&count=1`)
        
        

        const data = await response.json()
        

       
        return data.results
    } catch (error){
        
        console.error(error.data?.results?.message ?? "API inaccessible")
        return []
    }

}

async function getWeather(latitude,longitude){
    try {
        const response = await fetch(`${apiTemp}latitude=${latitude}&longitude=${longitude}&current=temperature_2m,precipitation,wind_speed_10m`)
        const data = await response.json()
        return data.current

    }   catch (error){
        console.error(error.data?.current?.message ?? "API inaccessible")
        return []
    }

}

function eventWeather(){

    formVille.addEventListener("submit",weather)

}

eventWeather()

async function weather(event){
        event.preventDefault()
        const loader=document.getElementById("loader")
        loader.style.display='block'

        let coordinates

        try{
            coordinates = await getCoordinates(event.target.ville.value)
            loader.style.display="none"

            if(coordinates==null){
                throw new Error("Ville introuvable")
            }
            ajouterVille(coordinates[0].name)
        }catch(error){
            console.error(error.message)
            ajouterVille(error.message)
        }
        




            
        const weather = await getWeather(coordinates[0].latitude,coordinates[0].longitude)

        meteo(weather)

        
        
}

function ajouterVille(nameCity){
    let city = document.getElementById("city")

    city.textContent=""

    let pVille = document.createElement("p")
    pVille.textContent = nameCity

    city.appendChild(pVille)

}

function meteo(weather){

    const temperature = document.getElementById("temperature")
    const wind = document.getElementById("wind")
    const precipitation = document.getElementById("precipitation")

    temperature.textContent=""
    wind.textContent=""
    precipitation.textContent=""

    let pTemperature = document.createElement("p")
    pTemperature.textContent = `${weather.temperature_2m} °C`

    let pWind = document.createElement("p")
    pWind.textContent = `${weather.wind_speed_10m} km/h`

    let pPrecipitation = document.createElement("p")
    pPrecipitation.textContent = `${weather.precipitation} mm`

    temperature.appendChild(pTemperature)
    wind.appendChild(pWind)
    precipitation.appendChild(pPrecipitation)

}