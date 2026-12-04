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
        <div id="color" class="border ${collor} rounded-xl  w-[100%] h-[100%] ">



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
                        <button type="button " name="btnModifier" data-id=${plante.id} class="border btnModifier rounded-xl w-[50%] h-10 bg-[#6DD5FA]">modifier</button>
                        <button type="button " data-id=${plante.id} class="border  btnSupprimer rounded-xl w-[50%] h-10 bg-red-200">supprimer</button>
                    </div>
        </div>
        `


    });

}