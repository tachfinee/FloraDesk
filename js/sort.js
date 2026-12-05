import {sort,plantes} from './state.js'
import {afficherPlantes} from './plant-cards.js'

export function sortEvent(){

    sort.addEventListener("input",(e)=>{

    let sortdePlantes = {
        value : []
    }
switch (e.target.value) {
  case "nomAz":
    sortdePlantes.value=sortAz()
    break
  case "nomZa":
    sortdePlantes.value=sortZa()
    break
  case "prixCroissant":
    sortdePlantes.value=sortPrixCroissant()
    break
  case "prixDeroissant":
    sortdePlantes.value=sortPrixDecroissant()
    break
  case "quantite":
    sortdePlantes.value=sortQuantity()
    break
  default:
    sortdePlantes.value=plantes.value
}

afficherPlantes(sortdePlantes)
    
})

}


function sortAz(){

    const sortdePlantes = [...plantes.value].sort((a,b)=> {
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

    const sortdePlantes = [...plantes.value].sort((a,b)=> {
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
    const sortdePlantes = [...plantes.value].sort((a, b) => a.price - b.price);
    return sortdePlantes
}

function sortPrixDecroissant(){
    const sortdePlantes = [...plantes.value].sort((a, b) => b.price - a.price);
    return sortdePlantes
}

function sortQuantity(){
    const sortdePlantes = [...plantes.value].sort((a, b) => b.quantity - a.quantity);
    return sortdePlantes
}