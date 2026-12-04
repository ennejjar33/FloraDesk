function validationForm(formActivite, plantes) {
    formActivite.addEventListener("submit", (event) => {
        event.preventDefault()

        if (!regexNom()) return
        if (!regexNomScientifique()) return
        if (!regexStock()) return
        if (!regexPrice()) return

        let nouveauPlante = {
            id: Date.now(),
            name: formActivite.nomPlant.value,
            scientificName: formActivite.nomScientifique.value,
            category: formActivite.catigorie.value,
            exposition: formActivite.exposition.value,
            watering: formActivite.watering.value,
            quantity: Number(formActivite.stock.value),
            price: Number(formActivite.prix.value),
            image: "assets/logo.png"
        }

        plantes.push(nouveauPlante)
        cartes.innerHTML = ""
        affichagePlants(plantes)
        document.getElementById("nombreTotal2").innerHTML = ""
        document.getElementById("totalStock2").innerHTML = ""
        document.getElementById("priceTotal2").innerHTML = ""
        statistique(plantes)

        localStorage.setItem("plantes", JSON.stringify(plantes))

        formAjoute.classList.add("hidden")
        formActivite.reset()
    })
}




function regexNom() {
    let regex = /^[A-Za-zÀ-ÿ]+(?:[ '-][A-Za-zÀ-ÿ]+){0,3}$/

    if (!regex.test(nomPlant.value)) {
        nomPlant.value = ""
        alert("le nom incorrect")
        return false
    }
    return true
}



function regexNomScientifique() {
    let regex = /^[A-Za-zÀ-ÿ]+(?:[ '-][A-Za-zÀ-ÿ]+){0,3}$/

    if (!regex.test(nomScientifique.value)) {
        nomScientifique.value = ""
        alert("Nom scientifique incorrect")
        return false
    }
    return true
}


function regexStock() {
    const regex = /^(1000|[1-9]\d{0,2})$/;

    if (!regex.test(stock.value)) {
        stock.value = "";
        alert("Le nombre de stock est incorrect (1 à 1000)");
        return false;
    }
    return true;
}




function regexPrice() {
    if (!(Number(prix.value) > 0 && Number(prix.value) < 500)) {
        prix.value = ""
        alert("prix incorrect")
        return false
    }
    return true
}