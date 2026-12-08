function upDate(previewPic) {
    console.log("Événement déclenché sur :", previewPic.alt);
    const displayBox = document.getElementById("image");
    displayBox.style.backgroundImage = "url('" + previewPic.src + "')";
    displayBox.innerHTML = previewPic.alt;
}

function unDo() {
    const displayBox = document.getElementById("image");
    displayBox.style.backgroundImage = "url('')";
    displayBox.innerHTML = "Survolez ou sélectionnez une image au clavier pour l'afficher ici.";
}
