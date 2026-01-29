function showSection(id) {
  const pages = document.querySelectorAll('.page');
  pages.forEach(page => page.classList.remove('active'));

  document.getElementById(id).classList.add('active');
  window.scrollTo(0, 0);
}

function mostrarMensaje() {
  document.getElementById("mensaje").textContent =
    "Gracias por escribirnos 💛 Te responderemos muy pronto.";
}
