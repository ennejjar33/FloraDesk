const plantes = JSON.parse(localStorage.getItem("plantes"))


let cartes = document.getElementById("cartes")
const totalStock = document.getElementById("totalStock")
const nombreTotal = document.getElementById("nombreTotal")
const priceTotal = document.getElementById("prixTotal")
const filtrage = document.getElementById("filter")
const tri = document.getElementById("tri")
const formActivite = document.forms["form"]
const formAjoute = document.getElementById("formAjoute")
const btnajoute = document.getElementById("btnAjoute")
const btnRecherche = document.getElementById("btnRecherche")
const formModifie = document.getElementById("formModifie")
const btnModifier = document.getElementById("btnModifier")




async function getData() {

    let response = await fetch("./plantes.json");
    let data = await response.json();
    let plantes = data.plants


    affichagePlants(plantes)
    filtrageCategorie(plantes)
    statistique(plantes)
    triGeneral(plantes)
    validationForm(formActivite, plantes)
    rechercheGeneral(plantes)
    modificationSupprition(plantes)
    localStorage.setItem("plantes", JSON.stringify(plantes))


}
getData()



function affichagePlants(plantes) {

    cartes.innerHTML = ""
    plantes.forEach(plante => {
        let collor
        if (plante.quantity <= 5) {
            collor = "bg-red-300"
        } else {
            collor = "bg-[#F7F4ED]"
        }

        cartes.innerHTML += `
        <div id="color" class="border ${collor} rounded-xl  w-100 h-130 ">



                    <img src="${plante.image}" alt="Thyme" class=" border rounded-xl h-[61%] w-[100%]">
                    <div class="p-2">
                        <p>${plante.name}</p>
                        <p>${plante.scientificName} </p>
                        <p>${plante.category}</p>

                    </div>
                    <div class="flex display: flex gap-10 m-3 p-1">
                        <p class="border rounded-xl w-[50%] h-8 p-1 bg-[#89D7B7]">Stock: ${plante.quantity}</p>
                        <p>${plante.price} DH</p>
                    </div>
                    <div class="flex display: flex gap-3 justify-center m-2">
                        <button type="button " name="btnModifier" data-id=${plante.id} class="border btnModifier rounded-xl w-[50%] h-10 bg-teal-200">modifier</button>
                        <button type="button " data-id=${plante.id} class="border  btnSupprimer rounded-xl w-[50%] h-10 bg-red-200">supprimer</button>
                    </div>
        </div>
        `


    });

}

///////////////////////statistique///////////////////

function statistique(plantes) {
    stockTotal(plantes)
    typeTotal(plantes)
    prixTotal(plantes)
}

function typeTotal(plantes) {
    let plantUnite = plantes.length
    nombreTotal.innerHTML += `
    <p class="text-4xl italic">${plantUnite}</p>`
}

function prixTotal(plantes) {
    let total = plantes.reduce((acc, plante) => acc + (plante.quantity * plante.price), 0)
    priceTotal.innerHTML += `
    <p class="text-4xl italic">${total} DH</p>`
}

function stockTotal(plantes) {
    let total = plantes.reduce((acc, plante) => acc + plante.quantity, 0)
    totalStock.innerHTML += `
        <p class="text-4xl italic">${total}</p> `
}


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

////////////////filtrage////////////////////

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
    })}



///////////////////recherche/////////////////////////
function rechercheGeneral(plantes) {

    btnRecherche.addEventListener("input", () => {
        let rechercheNom = plantes.filter(plante => plante.name.toLowerCase().includes(btnRecherche.value.toLowerCase()))
        let rechercheScientifique = plantes.filter(plante => plante.scientificName.toLowerCase().includes(btnRecherche.value.toLowerCase()))
        cartes.innerHTML = ""
        affichagePlants(rechercheNom)
        affichagePlants(rechercheScientifique)
        if (rechercheNom.length == 0 || rechercheScientifique.length ==0) {
            elementCreate()
        }
    })
}

/////////////////tri//////////////////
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

/////////////////validation///////////////////

function validationForm(formActivite, plantes) {
    formActivite.addEventListener("submit", (event) => {
        event.preventDefault()
        let regex = /^[A-Za-zÀ-ÿ]+(?:[ '-][A-Za-zÀ-ÿ]+){0,3}$/

        if (!regex.test(nomPlant.value)) {
            nomPlant.value = ""
            alert("le nom incorrect")
            return
        }
        if (!regex.test(nomScientifique.value)) {
            nomScientifique.value = ""
            alert("Nom scientifique incorrect")
            return
        }
        if (!regex.test(catigorie.value)) {
            catigorie.value = ""
            alert("la categorie incorrect")
            return
        }
        if (!(Number(stock.value) > 0 && Number(stock.value) < 100)) {
            stock.value = ""
            alert("le nombre de stock incorrect")
            return
        }
        if (!(Number(prix.value) > 0 && Number(prix.value) < 500)) {
            prix.value = ""
            alert("prix incorrect")
            return
        }

        let nouveauPlante = {
            id: Date.now(),
            name: formActivite.nomPlant.value,
            scientificName: formActivite.nomScientifique.value,
            category: formActivite.catigorie.value,
            exposition: formActivite.exposition.value,
            watering: formActivite.watering.value,
            quantity: Number(formActivite.stock.value),
            price: Number(formActivite.prix.value),
            image: "https://images.unsplash.com/photo-1470058869958-2a77ade41c02?auto=format&fit=crop&w=600&q=80"
        }

        plantes.push(nouveauPlante)

        affichagePlants(plantes)
        nombreTotal.innerHTML = ""
        totalStock.innerHTML = ""
        priceTotal.innerHTML = ""
        statistique(plantes)

        localStorage.setItem("plantes", JSON.stringify(plantes))

        formAjoute.classList.add("hidden")
        formActivite.reset()
    })
}


////////////////modification et supprition//////////////////

btnajoute.addEventListener("click", () => {
    formAjoute.classList.remove("hidden")
})
document.getElementById("btnAnnuler").addEventListener("click", () => {
    formAjoute.classList.add("hidden");
});


function modificationSupprition(plantes) {

    cartes.addEventListener("click", (event) => {
        if (event.target.tagName === "BUTTON") {

            if (event.target.textContent === "modifier") {
                formModifie.classList.remove("hidden")
                formAjoute.classList.remove("hidden")

                let plante = plantes.find(x => x.id == event.target.dataset.id)
                console.log(plante)
                formActivite.nomPlant.value = plante.name
                formActivite.nomScientifique.value = plante.scientificName
                formActivite.catigorie.value = plante.category
                formActivite.exposition.value = plante.exposition
                formActivite.watering.value = plante.watering
                formActivite.stock.value = plante.quantity
                formActivite.prix.value = plante.price

                formModifie.onclick = (event) => {
                    event.preventDefault()
                    plante.name = formActivite.nomPlant.value
                    plante.scientificName = formActivite.nomScientifique.value
                    plante.category = formActivite.catigorie.value
                    plante.exposition = formActivite.exposition.value
                    plante.watering = formActivite.watering.value
                    plante.quantity = Number(formActivite.stock.value)
                    plante.price = Number(formActivite.prix.value)

                    affichagePlants(plantes)
                    nombreTotal.innerHTML = ""
                    totalStock.innerHTML = ""
                    priceTotal.innerHTML = ""
                    statistique(plantes)
                    localStorage.setItem("plantes", JSON.stringify(plantes))
                    formAjoute.classList.add("hidden")
                }
            }

            if (event.target.textContent === "supprimer") {
                const index = plantes.findIndex(x => x.id == event.target.dataset.id)
                if (!confirm("Êtes-vous sûr de vouloir supprimer ?")) { return }

                if (index !== -1) {
                    plantes.splice(index, 1)
                    affichagePlants(plantes)
                    nombreTotal.innerHTML = ""
                    totalStock.innerHTML = ""
                    priceTotal.innerHTML = ""
                    statistique(plantes)
                }
            }
        }
    }
    )
}













