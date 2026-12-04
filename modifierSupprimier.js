
const btnajoute = document.getElementById("btnAjoute")


btnajoute.addEventListener("click", () => {
    formAjoute.classList.remove("hidden")
    formModifie.classList.add("hidden")
    btnAjouteForm.classList.remove("hidden")
})
document.getElementById("btnAnnuler").addEventListener("click", () => {
    formAjoute.classList.add("hidden");
    form.reset()

});




function modificationSupprition(plantes) {

    cartes.addEventListener("click", (event) => {
        if (event.target.tagName === "BUTTON") {

            if (event.target.textContent === "modifier") {
                if (!confirm("Êtes-vous sûr de vouloir modifier ?")) { return }
                formModifie.classList.remove("hidden")
                btnAjouteForm.classList.add("hidden")
                formAjoute.classList.remove("hidden")

                let plante = plantes.find(x => x.id == event.target.dataset.id)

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
                    document.getElementById("nombreTotal2").innerHTML = ""
                    document.getElementById("totalStock2").innerHTML = ""
                    document.getElementById("priceTotal2").innerHTML = ""
                    statistique(plantes)

                    localStorage.setItem("plantes", JSON.stringify(plantes))

                    formAjoute.classList.add("hidden")
                    form.reset()
                }
            }

            suppression(plantes, event)


        }

    }
    )
}


function suppression(plantes, event) {
    if (event.target.textContent === "supprimer") {
        const index = plantes.findIndex(x => x.id == event.target.dataset.id)
        if (!confirm("Êtes-vous sûr de vouloir supprimer ?")) { return }

        if (index !== -1) {
            plantes.splice(index, 1)
            affichagePlants(plantes)
            document.getElementById("nombreTotal2").innerHTML = ""
            document.getElementById("totalStock2").innerHTML = ""
            document.getElementById("priceTotal2").innerHTML = ""

            statistique(plantes)


            localStorage.setItem("plantes", JSON.stringify(plantes))

        }
    }
}