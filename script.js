let tiempoInicio;
let intervalo;
let tiemposRegistrados = [];
let corriendo = false;

function iniciar() {
    if (!corriendo) {
        tiempoInicio = Date.now();
        intervalo = setInterval(actualizarDisplay, 10);
        corriendo = true;
        document.getElementById('btnIniciar').disabled = true;
        document.getElementById('btnCapturar').disabled = false;
    }
}

function actualizarDisplay() {
    const ahora = Date.now();
    const transcurrido = ahora - tiempoInicio;
    document.getElementById('display').innerText = formatearTiempo(transcurrido);
}

function formatearTiempo(ms) {
    let fecha = new Date(ms);
    let mins = fecha.getUTCMinutes().toString().padStart(2, '0');
    let segs = fecha.getUTCSeconds().toString().padStart(2, '0');
    let msecs = fecha.getUTCMilliseconds().toString().padStart(3, '0');
    return `${mins}:${segs}.${msecs}`;
}

function capturar() {
    const ahora = Date.now();
    const tiempoFinal = ahora - tiempoInicio;
    const nombre = document.getElementById('nombreCompetidor').value || `Competidor ${tiemposRegistrados.length + 1}`;
    
    let diferencia = 0;
    if (tiemposRegistrados.length > 0) {
        diferencia = tiempoFinal - tiemposRegistrados[0].milisegundos;
    }

    const nuevoRegistro = {
        nombre: nombre,
        milisegundos: tiempoFinal,
        formateado: formatearTiempo(tiempoFinal),
        difFormateada: diferencia === 0 ? "---" : `+${formatearTiempo(diferencia)}`
    };

    tiemposRegistrados.push(nuevoRegistro);
    actualizarTabla();
    document.getElementById('nombreCompetidor').value = ''; // Limpiar input
}

function actualizarTabla() {
    const tbody = document.getElementById('tablaTiempos');
    tbody.innerHTML = '';
    tiemposRegistrados.forEach((c, i) => {
        tbody.innerHTML += `
            <tr>
                <td>${i + 1}</td>
                <td>${c.nombre}</td>
                <td>${c.formateado}</td>
                <td style="color: ${i === 0 ? 'green' : 'red'}">${c.difFormateada}</td>
            </tr>`;
    });
}

function reiniciar() {
    clearInterval(intervalo);
    corriendo = false;
    tiemposRegistrados = [];
    document.getElementById('display').innerText = "00:00:00.000";
    document.getElementById('tablaTiempos').innerHTML = '';
    document.getElementById('btnIniciar').disabled = false;
    document.getElementById('btnCapturar').disabled = true;
}