import { getPets, getWalkers } from "./database.js"

const pets = getPets()

document.addEventListener(
    "click",
    (newClickEvent) => {
        const petGetsClickedOn = newClickEvent.target

        const datasetWalkerId = petGetsClickedOn.dataset.walkerforeignkey

        //Find the whole walker object based on the walkerId joining on the Id of the walker
        const walkers = getWalkers()
    if (petGetsClickedOn.dataset.type === "pet"){
        for (const walker of walkers){
            if (walker.id === parseInt(datasetWalkerId)) {
                window.alert(`This pet gets walked by ${walker.name}`)
            }
        }
    }
    }
)

export const RegisteredPets = () => {
    let petHTML = "<ul>"

    for (const pet of pets) {
        petHTML += `<li data-walkerforeignkey="${pet.walkerId}"
                        data-type = "pet">
                        ${pet.name}
                        </li>`
    }

    petHTML += "</ul>"

    return petHTML
}

