// --- operadores (números, operadores, paréntesis) ---
const operadores = exp => exp.match(/\d+|\+|\-|\*|\/|\(|\)/g);

// --- Infija → Postfija ---
const aPostfija = operador => {
  const salida = [], pila = [];
  const prec = { '+': 1, '-': 1, '*': 2, '/': 2 };

  for (let t of operador) {
    if (/^\d+$/.test(t)) salida.push(t);
    else if (t === '(') pila.push(t);
    else if (t === ')') {
      while (pila.at(-1) !== '(') salida.push(pila.pop());
      pila.pop();
    } else { // operador
      while (pila.length && prec[pila.at(-1)] >= prec[t]) salida.push(pila.pop());
      pila.push(t);
    }
  }
  return [...salida, ...pila.reverse()];
};

// --- Infija → Prefija ---
const aPrefija = operador => {
  const invertidos = [...operador].reverse().map(t => 
    t === '(' ? ')' : t === ')' ? '(' : t
  );
  return aPostfija(invertidos).reverse();
};

// --- Evaluar con JS ---
const evaluar = exp => Function(`return ${exp}`)();

// --- Evaluar postfija ---
const evalPostfija = operador => {
  const pila = [];
  for (let t of operador) {
    if (/^\d+$/.test(t)) pila.push(+t);
    else {
      const b = pila.pop(), a = pila.pop();
      pila.push({ '+': a+b, '-': a-b, '*': a*b, '/': a/b }[t]);
    }
  }
  return pila[0];
};

// --- Evento botón ---
document.querySelector("#convertir").addEventListener("click", () => {
  const exp = document.querySelector("#expresion").value.replace(/\s+/g, "");
  if (!exp) return alert("Escribe una expresión");

  const operador = operadores(exp);

  // Infija
  const t1 = performance.now();
  const resInfija = evaluar(exp);
  const t2 = performance.now();

  // Postfija
  const t3 = performance.now();
  const post = aPostfija(operador);
  const resPost = evalPostfija(post);
  const t4 = performance.now();

  // Prefija
  const t5 = performance.now();
  const pre = aPrefija(operador);
  const resPre = resInfija; // mismo cálculo
  const t6 = performance.now();

  // Mostrar resultados en DOM
  infija.textContent     = exp;
  res_infija.textContent = resInfija;
  tiempo_ni.textContent  = `${(t2 - t1).toFixed(4)} ms`;

  postfija.textContent     = post.join(" ");
  res_postfija.textContent = resPost;
  tiempo_npo.textContent   = `${(t4 - t3).toFixed(4)} ms`;

  prefija.textContent     = pre.join(" ");
  res_prefija.textContent = resPre;
  tiempo_np.textContent   = `${(t6 - t5).toFixed(4)} ms`;
});
