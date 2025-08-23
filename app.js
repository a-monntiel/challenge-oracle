// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.
// Lista en memoria de los amigos
let amigos = [];

// Cacheo simple de nodos (el script se carga con 'defer')
const $input = document.getElementById('amigo');
const $lista = document.getElementById('listaAmigos');
const $resultado = document.getElementById('resultado');

/**
 * Agrega un nombre a la lista:
 * - Valida vacío
 * - Evita duplicados (insensible a mayúsculas)
 * - Limpia el campo y vuelve a enfocar
 * - Renderiza la lista en pantalla
 */
function agregarAmigo() {
  const nombre = ($input.value || '').trim();

  if (!nombre) {
    alert('Por favor, inserte un nombre.');
    $input.focus();
    return;
  }

  const yaExiste = amigos.some(n => n.toLocaleLowerCase() === nombre.toLocaleLowerCase());
  if (yaExiste) {
    alert('Ese nombre ya está en la lista.');
    $input.select();
    return;
  }

  amigos.push(nombre);
  renderLista();
  $input.value = '';
  $input.focus();
}

/**
 * Dibuja la lista en el <ul id="listaAmigos"> y
 * limpia un posible resultado anterior.
 */
function renderLista() {
  $lista.innerHTML = '';
  amigos.forEach((n, i) => {
    const li = document.createElement('li');
    li.textContent = `${i + 1}. ${n}`;
    $lista.appendChild(li);
  });
  $resultado.innerHTML = '';
}

/**
 * Sortea un amigo al azar usando Math.random() / Math.floor()
 * y lo muestra en <ul id="resultado">.
 */
function sortearAmigo() {
  if (amigos.length === 0) {
    alert('Agrega al menos un nombre para sortear.');
    return;
  }

  const indice = Math.floor(Math.random() * amigos.length);
  const ganador = amigos[indice];

  $resultado.innerHTML = `<li>🎉 Amigo secreto: <strong>${ganador}</strong></li>`;
}

// UX extra: permitir Enter para "Agregar"
$input.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    e.preventDefault();
    agregarAmigo();
  }
});