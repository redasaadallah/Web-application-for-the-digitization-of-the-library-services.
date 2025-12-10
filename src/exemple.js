// Sauvegarde
localStorage.setItem("mesLivres", JSON.stringify([1, 2, 3]));

// Lecture
const livres = JSON.parse(localStorage.getItem("mesLivres")) || [];
