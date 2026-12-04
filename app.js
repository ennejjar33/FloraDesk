
let cartes = document.getElementById("cartes")
const totalStock = document.getElementById("totalStock")
const nombreTotal = document.getElementById("nombreTotal")
const priceTotal = document.getElementById("prixTotal")
const filtrage = document.getElementById("filter")
const tri = document.getElementById("tri")
const formActivite = document.forms["form"]
const formAjoute = document.getElementById("formAjoute")
const btnRecherche = document.getElementById("btnRecherche")
const formModifie = document.getElementById("formModifie")
const btnModifier = document.getElementById("btnModifier")
const btnVille = document.getElementById("btnVille")
const carteMeteo = document.getElementById("carteMeteo")
const bonjour = document.getElementById("bonjour")
const btnAjouteForm = document.getElementById("btnAjouteForm")



function spinner() {
    cartes.innerHTML = ` 
        <div id="loader" role="status" style="position:fixed; top:0; left:0; width:100%; height:100vh; display:flex; justify-content:center; align-items:center;">
            <svg aria-hidden="true" class="w-12 h-12 text-gray-300 animate-spin" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="32" cy="32" r="29" stroke="currentColor" stroke-width="5" />
                <path
                    d="M32 3C36.5778 3 41.0906 4.08374 45.1692 6.16256C49.2477 8.24138 52.7762 11.2562 55.466 14.9605C58.1558 18.6647 59.9304 22.9531 60.6448 27.4748C61.3591 31.9965 60.9928 36.6232 59.5759 40.9762"
                    stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" class="text-gray-900" />
            </svg>
            <span class="sr-only">Chargement...</span>
        </div>  
`
}


async function getData() {
    spinner()
    await new Promise((temp)=> setTimeout(temp, 300))
    try {

        let plantes = JSON.parse(localStorage.getItem("plantes"))

        if (!plantes) {
            const response = await fetch("./plantes.json")
            const data = await response.json()
            plantes = data.plants
            localStorage.setItem("plantes", JSON.stringify(plantes))



        }

        affichagePlants(plantes)
        filtrageCategorie(plantes)
        statistique(plantes)
        triGeneral(plantes)
        validationForm(formActivite, plantes)
        rechercheGeneral(plantes)
        modificationSupprition(plantes)



    } catch (error) {
        console.error(error);


    }


}
getData()











//////////////////affichage plantes/////////////////


///////////////////////statistique///////////////////





////////////////filtrage////////////////////




///////////////////recherche/////////////////////////


/////////////////tri//////////////////

/////////////////validation///////////////////




////////////////modification et suppression//////////////////






// getData()












