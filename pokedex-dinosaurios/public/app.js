const API = 'http://localhost:3000/api/dinosaurios';
let dinos = [];

function cargar() {
    fetch(API)
    .then(res => res.json())
    .then(data => {
        dinos = data;
        mostrar(dinos);
    });
}

function mostrar(lista) {
    const carrusel = document.getElementById('carrusel');
    carrusel.innerHTML = '';

    lista.forEach(dino => {
        let imagen = dino.imagen || 'https://upload.wikimedia.org/wikipedia/commons/6/6e/Tyrannosaurus_Rex.png';

        carrusel.innerHTML += `
            <div class="card" onclick="verDetalle(${dino.id})">
                <img src="${imagen}">
                <h3>${dino.nombre}</h3>
                <button onclick="eliminar(${dino.id}); event.stopPropagation();">Eliminar</button>
            </div>
        `;
    });
}

function agregar() {
    const nombre = document.getElementById('nombre').value;
    const tipo = document.getElementById('tipo').value;
    const imagen = document.getElementById('imagen').value;

    const epoca = document.getElementById('epoca').value;
    const familia = document.getElementById('familia').value;
    const dieta = document.getElementById('dieta').value;
    const descripcion = document.getElementById('descripcion').value;

    console.log("ENVIANDO:", { nombre, tipo, imagen, epoca, familia, dieta, descripcion });

    if (!nombre || !tipo || !imagen) {
        alert('Completa los campos obligatorios');
        return;
    }

    fetch(API, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nombre, tipo, imagen, epoca, familia, dieta, descripcion })
    })
    .then(res => res.json())
    .then(data => {
        console.log("RESPUESTA:", data);
        alert('Agregado correctamente');
        cargar();
    });
}

function eliminar(id) {
    fetch(`${API}/${id}`, { method: 'DELETE' })
    .then(() => cargar());
}

function verDetalle(id) {
    const dino = dinos.find(d => d.id === id);

    document.getElementById('modal-nombre').innerText = dino.nombre;
    document.getElementById('modal-imagen').src = dino.imagen;

    document.getElementById('modal-tipo').innerText = dino.tipo || 'Desconocido';
    document.getElementById('modal-epoca').innerText = dino.epoca || 'Desconocida';
    document.getElementById('modal-familia').innerText = dino.familia || 'Desconocida';
    document.getElementById('modal-dieta').innerText = dino.dieta || 'Desconocida';
    document.getElementById('modal-descripcion').innerText = dino.descripcion || 'Sin descripción';

    document.getElementById('modal').style.display = 'block';
}

function cerrarModal() {
    document.getElementById('modal').style.display = 'none';
}

function filtrar() {
    const filtro = document.getElementById('filtro').value;

    if (filtro === 'Todos') {
        mostrar(dinos);
    } else {
        const filtrados = dinos.filter(d => d.tipo === filtro);
        mostrar(filtrados);
    }
}


cargar();