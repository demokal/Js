async function cargarFlores() {

  try {

    estado.innerHTML = `
      <p class="text-primary text-center">
        Cargando catálogo...
      </p>
    `;

    const respuesta = await fetch("../json/data.json");

    if (!respuesta.ok) {
      throw new Error();
    }

    flores = await respuesta.json();

    renderizarFlores(flores);


    estado.innerHTML = `
      <p class="text-success text-center">
        Catálogo cargado correctamente.
      </p>
    `;

  } catch {

    estado.innerHTML = `
      <p class="text-danger text-center">
        Error al cargar los productos.
      </p>
    `;

  } finally {

    setTimeout(() => {
      estado.innerHTML = "";
    }, 3000);

  }

}

function sumarCantidad(indice) {

  const producto = carrito[indice];

  if (producto.cantidad < producto.stock) {

    producto.cantidad++;

    localStorage.setItem(
      "carrito",
      JSON.stringify(carrito)
    );

    actualizarCarrito();

  } else {

    Swal.fire({
      title: "Stock máximo alcanzado",
      text: `Solo hay ${producto.stock} unidades disponibles`,
      icon: "warning"
    });

  }
}

function restarCantidad(indice) {

  carrito[indice].cantidad--;

  if (carrito[indice].cantidad <= 0) {
    carrito.splice(indice, 1);
  }

  localStorage.setItem(
    "carrito",
    JSON.stringify(carrito)
  );

  actualizarCarrito();
}

