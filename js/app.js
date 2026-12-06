import { eventWeather } from './weather.js';
import { dashboard } from './dashboard.js'

import {afficherPlantes} from './plant-cards.js'

import { handlePlant } from './handle-plant.js';

import { savePlant } from './save-plant.js';

import {plantes} from './state.js'

import {showModalEvent,closeModalEvent} from './handle-modal.js'

import { searchEvent } from './search.js';

import { filterCategoryEvent } from './filter-category.js';

import { sortEvent } from './sort.js'

import { getData } from './get-data.js';




main()





async function main(){
    plantes.value = await getData()

    
    afficherPlantes(plantes)

    dashboard(plantes)

    showModalEvent()
    closeModalEvent()

    savePlant()

    handlePlant()



}



searchEvent()

filterCategoryEvent()

sortEvent()

eventWeather()



