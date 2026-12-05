import {url} from './state.js'

export async function getData(){
    const response = await fetch(url)
    const data = await response.json()
    return data.plants

}