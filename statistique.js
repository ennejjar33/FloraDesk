


function statistique(plantes) {

    stockTotal(plantes)
    typeTotal(plantes)
    prixTotal(plantes)
}

function typeTotal(plantes) {
    document.getElementById("nombreTotal2").textContent = plantes.length
}


function stockTotal(plantes) {
    const total = plantes.reduce((acc, p) => acc + p.quantity, 0)
    document.getElementById("totalStock2").textContent = total
}


function prixTotal(plantes) {
    const total = plantes.reduce((acc, p) => acc + p.quantity * p.price, 0)
    document.getElementById("priceTotal2").textContent = total
}