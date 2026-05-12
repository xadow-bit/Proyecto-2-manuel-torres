function procesarFormulario() {
  const nombre = document.getElementById("nombre").value.trim();
  const sucursal = document.getElementById("sucursal").value.trim();
  const divErrores = document.getElementById("errores");
  const divResultado = document.getElementById("resultado");
  
  divErrores.style.display = "none";
  divResultado.style.display = "none";
  divErrores.innerHTML = "";
  
  let mensajesError = [];
  let sumaPesos = 0;
  let puntajeTotal = 0;

  if (nombre === "") mensajesError.push("El nombre del cliente no puede estar vacío.");
  if (sucursal === "") mensajesError.push("La sucursal visitada no puede estar vacía.");

  for (let i = 1; i <= 5; i++) {
    const aspecto = document.getElementById(`aspecto${i}`).value.trim();
    const calif = parseFloat(document.getElementById(`calif${i}`).value);
    const peso = parseFloat(document.getElementById(`peso${i}`).value);

    if (aspecto === "") {
        mensajesError.push(`El nombre del aspecto ${i} debe estar lleno.`);
    }

    if (isNaN(calif) || calif < 1 || calif > 5) {
      mensajesError.push(`La calificación del aspecto ${i} debe estar entre 1 y 5.`);
    }

    if (isNaN(peso) || peso < 0 || peso > 100) {
      mensajesError.push(`El peso del aspecto ${i} debe estar entre 0 y 100.`);
    } else {
      sumaPesos += peso; 
    }

    if (!isNaN(calif) && !isNaN(peso)) {
      puntajeTotal += calif * (peso / 100);
    }
  }

  if (sumaPesos !== 100) {
    mensajesError.push(`Los pesos deben sumar 100% (actual: ${sumaPesos}%).`);
  }

  if (mensajesError.length > 0) {
    divErrores.innerHTML = "<strong>Corrige los siguientes errores:</strong><br>• " + mensajesError.join("<br>• ");
    divErrores.style.display = "block";
    return;
  }

  let categoria = "";
  let claseCss = "";

  if (puntajeTotal >= 4.5) {
    categoria = "Cliente Promotor";
    claseCss = "promotor";
  } else if (puntajeTotal >= 3.5) {
    categoria = "Cliente Satisfecho";
    claseCss = "satisfecho";
  } else if (puntajeTotal >= 2.5) {
    categoria = "Cliente Neutral";
    claseCss = "neutral";
  } else {
    categoria = "Cliente Detractor";
    claseCss = "detractor";
  }

  divResultado.className = claseCss;
  divResultado.innerHTML = `
    Satisfacción: ${puntajeTotal.toFixed(2)} / 5.00 <br>
    Categoría: ${categoria}
  `;
  divResultado.style.display = "block";
}

const btn = document.getElementById("btnCalcular");
btn.addEventListener("click", procesarFormulario);