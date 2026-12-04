
function elementCreate() {


    let carte = document.createElement("div")
    carte.setAttribute("class", "col-span-full flex flex-col items-center gap-3 p-10 text-gray-500")
    let icon = document.createElement("i")
    icon.setAttribute("class", "fa-solid fa-magnifying-glass text-5xl")
    let paragraph = document.createElement("p")
    paragraph.setAttribute("class", "text-xl")
    paragraph.textContent = "Aucun résultat trouvé"
    carte.appendChild(icon)
    carte.appendChild(paragraph)
    cartes.appendChild(carte)


    
}



////////////////filtre///////////////////
function filtrageCategorie(plantes) {

    filtrage.addEventListener("change", (event) => {
        let fltr = plantes.filter(plante =>
            plante.category.toLowerCase() == event.target.value.toLowerCase()
        )
        cartes.innerHTML = ""
        affichagePlants(fltr)
        triGeneral(fltr)

        if (event.target.value == "All") {
            cartes.innerHTML = ""
            affichagePlants(plantes)
        }

        if (fltr.length == 0) {
            elementCreate()
        }
    })
}


////////////////////// tri////////////////

function triGeneral(plantes) {

    tri.addEventListener("change", (event) => {

        if (event.target.value == "A-Z") {

            plantes.sort((plante1, plante2) => plante1.name.localeCompare(plante2.name))

        } else if (event.target.value == "Z-A") {
            plantes.sort((plante1, plante2) => plante2.name.localeCompare(plante1.name))

        } else if (event.target.value == "prix croissant") {
            plantes.sort((plante1, plante2) => plante1.price - plante2.price)

        } else if (event.target.value == "prix décroissant") {
            plantes.sort((plante1, plante2) => plante2.price - plante1.price)

        } else if (event.target.value == "quantité en stock croissant") {
            plantes.sort((plante1, plante2) => plante1.quantity - plante2.quantity)


        } else if (event.target.value == "quantité en stock décroissant") {
            plantes.sort((plante1, plante2) => plante2.quantity - plante1.quantity)

        }
        cartes.innerHTML = ""
        affichagePlants(plantes)

    })
}



///////////////////recherche/////////////////////////
function rechercheGeneral(plantes) {

    btnRecherche.addEventListener("input", () => {
        let rechercheNom = plantes.filter(plante => plante.name.toLowerCase().includes(btnRecherche.value.toLowerCase()))
        let rechercheScientifique = plantes.filter(plante => plante.scientificName.toLowerCase().includes(btnRecherche.value.toLowerCase()))
        cartes.innerHTML = ""
        affichagePlants(rechercheNom)
        affichagePlants(rechercheScientifique)

        if (rechercheNom.length == 0 || rechercheScientifique.length == 0) {
            elementCreate()
        }
    })
}