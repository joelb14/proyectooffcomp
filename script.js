let phLabels = [];
let phExpData = [];
let phTeoData = [];
let grafPH = null;

let datosPardeamiento = [];
let grafPardeamiento = null;

// DISOCIACIÓN
function mostrarDisociacion() {
  const datos = {
    vinagre: {
      eq: "CH₃COOH ⇌ H⁺ + CH₃COO⁻",
      exp: "El ácido acético se disocia parcialmente, liberando H⁺ y causando acidez."
    },
    limon: {
      eq: "H₃C₆H₅O₇ ⇌ H⁺ + H₂C₆H₅O₇⁻",
      exp: "El ácido cítrico libera protones H⁺ aumentando la acidez."
    },
    agua: {
      eq: "H₂O ⇌ H⁺ + OH⁻",
      exp: "El agua se autoioniza ligeramente manteniendo pH cercano a 7."
    },
    bicarbonato: {
      eq: "HCO₃⁻ + H₂O ⇌ H₂CO₃ + OH⁻",
      exp: "El bicarbonato actúa como base débil produciendo OH⁻."
    },
    detergente: {
      eq: "Base + H₂O ⇌ BH⁺ + OH⁻",
      exp: "Los detergentes generan OH⁻ haciendo el medio básico."
    }
  };

  const s = document.getElementById("sustancia").value;
  document.getElementById("disociacion").innerText = s ? datos[s].eq : "";
  document.getElementById("explicacionDisociacion").innerText = s ? datos[s].exp : "";
}

// CÁLCULO pH y pOH
function calcularEquilibrio() {
  let tipo = document.getElementById("tipo").value;
  let x = parseFloat(document.getElementById("x").value);
  let K = parseFloat(document.getElementById("k").value);

  let h, oh, ph, poh;

  if (tipo === "acido") {
    h = Math.sqrt(K * x);
    ph = -Math.log10(h);
    poh = 14 - ph;
    oh = Math.pow(10, -poh);
  } else {
    oh = Math.sqrt(K * x);
    poh = -Math.log10(oh);
    ph = 14 - poh;
    h = Math.pow(10, -ph);
  }

  document.getElementById("resultado").innerText =
    `pH = ${ph.toFixed(2)} | pOH = ${poh.toFixed(2)}`;

  document.getElementById("pasos").innerText =
`Modelo de equilibrio:
x = ${x}
K = ${K}

[H⁺] = ${h.toExponential(2)}
[OH⁻] = ${oh.toExponential(2)}

pH = ${ph.toFixed(2)}
pOH = ${poh.toFixed(2)}`;
}

// TABLA Y GRÁFICA pH
function agregarPH() {
  let m = document.getElementById("muestraPH").value;
  let exp = parseFloat(document.getElementById("phExp").value);
  let teo = parseFloat(document.getElementById("phTeo").value);
  let error = Math.abs((exp - teo) / teo) * 100;

  document.getElementById("tablaPH").innerHTML +=
    `<tr><td>${m}</td><td>${exp}</td><td>${teo}</td><td>${error.toFixed(2)}</td></tr>`;

  phLabels.push(m);
  phExpData.push(exp);
  phTeoData.push(teo);

  dibujarGrafPH();
}

function dibujarGrafPH() {
  if (grafPH) grafPH.destroy();

  grafPH = new Chart(document.getElementById("grafPH"), {
    type: "bar",
    data: {
      labels: phLabels,
      datasets: [
        { label: "pH experimental", data: phExpData },
        { label: "pH teórico", data: phTeoData }
      ]
    },
    options: {
      scales: { y: { min: 0, max: 14 } }
    }
  });
}

// PARDEAMIENTO
function agregarPardeamiento() {
  let a = document.getElementById("alimento").value;
  let c = document.getElementById("condicion").value;
  let t = parseInt(document.getElementById("tiempo").value);
  let g = parseInt(document.getElementById("pardeamiento").value);

  datosPardeamiento.push({ a, c, t, g });

  document.getElementById("tablaPardeamiento").innerHTML +=
    `<tr><td>${a}</td><td>${c}</td><td>${t}</td><td>${g}</td></tr>`;

  dibujarPardeamiento();
}

function dibujarPardeamiento() {
  if (grafPardeamiento) grafPardeamiento.destroy();

  let grupos = {};
  datosPardeamiento.forEach(d => {
    let key = d.a + " (" + d.c + ")";
    if (!grupos[key]) grupos[key] = [];
    grupos[key].push({ x: d.t, y: d.g });
  });

  let datasets = Object.keys(grupos).map(k => ({
    label: k,
    data: grupos[k],
    showLine: true,
    borderWidth: 2
  }));

  grafPardeamiento = new Chart(document.getElementById("grafPardeamiento"), {
    type: "scatter",
    data: { datasets },
    options: {
      scales: {
        x: { title: { display: true, text: "Tiempo (min)" } },
        y: { min: 0, max: 10, title: { display: true, text: "Grado de pardeamiento" } }
      }
    }
  });
}
