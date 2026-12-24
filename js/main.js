

let flores = []

const contenedor = document.getElementById("contenedor-flores");

// vista de los productos


function renderizarFlores(lista) {

  contenedor.innerHTML = "";

  lista.forEach((flor) => {
    const { nombre, precio, stock, color, imagen } = flor;
    contenedor.innerHTML += `
      <div class="col-md-3">
        <div class="card h-100 shadow producto"
             onclick="mostrarProducto(${flores.indexOf(flor)})">

          <img src="${imagen}"
               class="card-img-top"
               alt="${nombre}">

          <div class="card-body">
            <h5 class="card-title">${nombre}</h5>

            <p class="card-text">
              Flor color <strong>${color}</strong>.
            </p>

            <p class="badge bg-success">
              $${precio}
            </p>

            <p class="badge ${
              stock > 0 ? "bg-success" : "bg-danger"}">
              ${
              stock > 0 ? `Stock: ${stock}`: "Sin stock"}
            </p>
          </div>
        </div>
      </div>
    `;
    
  });
}



const estado = document.getElementById("estado");


if (contenedor) {
    cargarFlores();
}

const carrito = JSON.parse(localStorage.getItem("carrito")) || [];


function mostrarProducto(indice) {

  const flor = flores[indice];

  if (flor.stock > 0) {

    const productoEnCarrito = carrito.find(
  item => item.nombre === flor.nombre
);

if (productoEnCarrito) {
  productoEnCarrito.cantidad++;
} else {
  carrito.push({
    ...flor,
    cantidad: 1
  });
}

    localStorage.setItem(
      "carrito",
      JSON.stringify(carrito)
    );

    Swal.fire({
  toast: true,
  position: "top-end",
  icon: "success",
  title: `${flor.nombre} agregado al carrito`,
  showConfirmButton: false,
  timer: 800,
  timerProgressBar: true
});

    actualizarCarrito();

  } else {

  Swal.fire({
    title: "Sin stock",
    text: "Esta flor no está disponible actualmente.",
    icon: "warning"
  });
}}

// actualiza segun accion del usuario

function actualizarCarrito() {

  let contenido = "";

  carrito.forEach((item, index) => {

    const { nombre, precio, color, cantidad } = item;

    contenido += `
      <div class="border-bottom mb-2 pb-2">
        <h5>${nombre}</h5>
        <p>Color: ${color}</p>
        <p>Precio: $${precio}</p>
        <p>Cantidad: ${cantidad}</p>
    <div class="d-flex align-items-center gap-2 mb-2">
    <button class="btn btn-warning btn-sm"
            onclick="restarCantidad(${index})"> -
    </button>
    <span>
      <strong>${cantidad}</strong>
    </span>
    <button class="btn btn-success btn-sm"
            onclick="sumarCantidad(${index})"> +
    </button>
</div>

<p><strong>Subtotal: $${precio * cantidad}</strong></p>
      </div>
    `;
  });

  document.getElementById("contenidoCarrito").innerHTML = contenido;

 const total = carrito.reduce(
  (acum, item) => acum + (item.precio * item.cantidad),
  0
);

  document.getElementById("totalCarrito").textContent =
    `Total: $${total}`;

    document.getElementById("contadorCarrito").textContent =
    carrito.reduce((acum, item) => acum + item.cantidad, 0);
}


const formBuscar = document.getElementById("formBuscar");

if (formBuscar) {

  formBuscar.onsubmit = function(event) {

    event.preventDefault();

    const busqueda = document.getElementById("buscador").value.toLowerCase();

    const floresFiltradas = flores.filter((flor) =>
      flor.nombre.toLowerCase().includes(busqueda)
    );

    renderizarFlores(floresFiltradas);
  };

}

document.getElementById("btnPagar").addEventListener("click", () => {

  carrito.forEach(itemCarrito => {

    const florOriginal = flores.find(
      flor => flor.nombre === itemCarrito.nombre
    );

    if (florOriginal && florOriginal.stock > 0) {
      florOriginal.stock -= itemCarrito.cantidad;
    }
  });

  carrito.length = 0;

  localStorage.setItem(
    "carrito",
    JSON.stringify(carrito)
  );

  actualizarCarrito();

if (contenedor) {
    renderizarFlores(flores);
}

Swal.fire({
    title: "¡Compra realizada!",
    text: "Gracias por elegir nuestra florería.",
    icon: "success",
    confirmButtonText: "Aceptar"
});

});



if (window.location.pathname.includes("tienda.html")) {
    setTimeout(() => {
        Swal.fire({
            title: "📦 Estado del stock",
            text: "El stock de flores bajará al momento de pagar, si agregas más de las que hay, solo recibirás la cantidad acorde al stock.",
            icon: "info",
            confirmButtonText: "Entendido"
        });
    }, 1000);
}

document.getElementById("btnVaciarCarrito").addEventListener("click", () => {

  if (carrito.length === 0) {
    Swal.fire({
      title: "Carrito vacío",
      text: "No hay productos para eliminar.",
      icon: "info"
    });
    return;
  }

  Swal.fire({
    title: "¿Vaciar carrito?",
    text: "Se eliminarán todos los productos.",
    icon: "warning",
    showCancelButton: true,
    confirmButtonText: "Sí, vaciar",
    cancelButtonText: "Cancelar"
  }).then((result) => {

    if (result.isConfirmed) {

      carrito.length = 0;

      localStorage.setItem(
        "carrito",
        JSON.stringify(carrito)
      );

      actualizarCarrito();

    }
  });
});

document.addEventListener("DOMContentLoaded", () => {
    actualizarCarrito();
});

