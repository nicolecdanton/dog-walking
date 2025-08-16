import { getWalkers, getCities } from "./database.js"

const cities = getCities()
const walkers = getWalkers()

document.addEventListener(
    "click",
    (anotherClickEvent) => {
        const cityGetsClickedOn = anotherClickEvent.target
        const datasetwalkercityId = cityGetsClickedOn.dataset.walkercityId
        
        if (cityGetsClickedOn.dataset.type === "city"){
            for (const walker of walkers){
                if (walker.cityId === parseInt(datasetwalkercityId)){
                    window.alert(`This city is serviced by ${walker.name}`)
                    }
                }
        }
    }
)
//             if (datasetwalkercityId){
//                 const walkercityIds = datasetwalkercityId.split(",").map(id => parseInt(datasetwalkercityId));
//                 const matchingWalkers = walkers.filter(walker => walkercityIds.includes(walker.id));

//                 if (matchingWalkers.length > 0) {
//                     const names = matchingWalkers.map(w => w.name).join(" and ");
//                     window.alert(`This city is serviced by ${names}`);
//                 }
//             }
//         }
//     }
// )




export const CityList = () => {
    let citiesHTML = "<ol>"
    const cityNamesSeen = []
    for (const city of cities) {
        if (!cityNamesSeen.includes(city.name)) {
            citiesHTML += `<li data-cityid="${city.id}"
                                data-type= "city"
                                data-walkercity-id="${city.walkercityId}">
                                ${city.name}
                                </li>`
            cityNamesSeen.push(city.name)
        }
    }

    citiesHTML += "</ol>"

    return citiesHTML
}

