document.addEventListener('DOMContentLoaded', () => {
  const boton = document.getElementById('boton');
  if(!boton) return console.error ('No existe #boton');

  boton.addEventListener('click', (e) => {
    e.preventDefault();
    const service_title= document.getElementById("service_title")
    console.log(service_title.textContent);
    const parrafo = document.createElement("p");
    document.getElement
    parrafo.textContent = "esto es un parrafo"
    const parrafos_limpieza = document.getElementById("parrafos_limpieza")
    parrafos_limpieza.appendChild(parrafo)  
    const cat = document.getElementById("cat")
    alert(service_title.tetContent = ' '+cat.textcontent)

  });
}); 