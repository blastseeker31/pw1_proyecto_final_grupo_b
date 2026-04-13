document.addEventListener("DOMContentLoaded", function () {
    const pedidoForm = document.getElementById("pedido-form");
    const containerPedidos = document.getElementById("lista-pedidos");

    if (pedidoForm) {
        
        let sesion = localStorage.getItem("sesionActiva");
        if(sesion) {
            let usuario = JSON.parse(sesion);
            let inputNombre = document.getElementById("nombre-cliente");
            let inputEmail = document.getElementById("email-cliente");
            if(inputNombre) inputNombre.value = usuario.nombre;
            if(inputEmail) inputEmail.value = usuario.email;
        }

        const btnAgregar = document.getElementById("btn-agregar-orden");
        const contenedorOrdenes = document.getElementById("contenedor-ordenes");
        const totalDisplay = document.getElementById("total-pedido");
        let contadorOrdenes = 1;

        function calcularTotal() {
            let total = 0;
            const selects = document.querySelectorAll("#contenedor-ordenes select");
            selects.forEach(select => {
                if (select.selectedIndex > 0) {
                    let option = select.options[select.selectedIndex];
                    total += parseFloat(option.getAttribute("data-precio") || 0);
                }
            });
            totalDisplay.textContent = `Total: L. ${total.toFixed(2)}`;
            return total;
        }
        let primerPlato = document.querySelector(".select-plato");
        let primerBebida = document.querySelector(".select-bebida");
        if (window.valleArriba && window.valleArriba.poblarSelects) {
            window.valleArriba.poblarSelects(primerPlato, primerBebida);
        }
        if(primerPlato) primerPlato.addEventListener("change", calcularTotal);
        if(primerBebida) primerBebida.addEventListener("change", calcularTotal);

        if(btnAgregar) {
            btnAgregar.addEventListener("click", () => {
                contadorOrdenes++;
                const div = document.createElement("div");
                div.className = "orden-item";
                div.innerHTML = `
                    <h3>Orden #${contadorOrdenes}</h3>
                    <button type="button" class="btn-quitar-orden">X Quitar</button>
                    <div class="form-grupo">
                        <label>Plato a Pedir:</label>
                        <select class="select-plato"></select>
                    </div>
                    <div class="form-grupo">
                        <label>Bebida:</label>
                        <select class="select-bebida"></select>
                    </div>
                `;
                
                let pSelect = div.querySelector(".select-plato");
                let bSelect = div.querySelector(".select-bebida");
                window.valleArriba.poblarSelects(pSelect, bSelect);

                pSelect.addEventListener("change", calcularTotal);
                bSelect.addEventListener("change", calcularTotal);

                div.querySelector(".btn-quitar-orden").addEventListener("click", () => {
                    div.remove();
                    calcularTotal();
                });

                contenedorOrdenes.appendChild(div);
            });
        }

        pedidoForm.addEventListener("submit", function (e) {
            e.preventDefault();
            
            const nombre = document.getElementById("nombre-cliente");
            const direccion = document.getElementById("direccion");
            const telefono = document.getElementById("telefono");
            const notas = document.getElementById("notas");

            let valido = true;
            if (!window.valleArriba.validarCampo(nombre, "Ingresa un nombre.")) valido = false;
            if (!window.valleArriba.validarCampo(direccion, "Ingresa una dirección de entrega.")) valido = false;
            if (!window.valleArriba.validarCampo(telefono, "Ingresa un teléfono.")) valido = false;
            
            let total = calcularTotal();
            let itemsText = [];

            const combos = document.querySelectorAll(".orden-item");
            combos.forEach(combo => {
                let p = combo.querySelector(".select-plato");
                let b = combo.querySelector(".select-bebida");
                
                let pText = p.selectedIndex > 0 ? p.options[p.selectedIndex].text : null;
                let bText = b.selectedIndex > 0 ? b.options[b.selectedIndex].text : null;
                
                if (pText && bText) {
                    itemsText.push(`${pText} + ${bText}`);
                } else if (pText) {
                    itemsText.push(pText);
                } else if (bText) {
                    itemsText.push(bText);
                }
            });

            if (itemsText.length === 0) {
                alert("Debes seleccionar al menos un plato o bebida para la orden.");
                valido = false;
            }

            if (valido) {
                let ordenes = JSON.parse(localStorage.getItem("ordenes")) || [];
                
                ordenes.push({
                    id: Date.now(),
                    fecha: new Date().toLocaleString(),
                    nombre: nombre.value.trim(),
                    direccion: direccion.value.trim(),
                    telefono: telefono.value.trim(),
                    plato: itemsText.join(" | "),
                    total: total,
                    notas: notas.value.trim(),
                    estado: 'Pendiente'
                });

                localStorage.setItem("ordenes", JSON.stringify(ordenes));
                
                window.valleArriba.mostrarMensaje("mensaje-exito", "mensaje-exito");
                document.getElementById("mensaje-exito").textContent = "¡Pedido realizado con éxito!";
                pedidoForm.reset();
                if(totalDisplay) totalDisplay.textContent = "Total: L. 0.00";

                setTimeout(() => {
                    window.location.href = "pedidos.html";
                }, 2000);
            }
        });
    }

    if (containerPedidos) {
        mostrarPedidos();
    }
});

function mostrarPedidos() {
    const containerPedidos = document.getElementById("lista-pedidos");
    if (!containerPedidos) return;

    let sesion = localStorage.getItem("sesionActiva");
    let objSesion = sesion ? JSON.parse(sesion) : null;

    let ordenes = JSON.parse(localStorage.getItem("ordenes")) || [];

    if(objSesion) {
        ordenes = ordenes.filter(o => o.nombre.toLowerCase() === objSesion.nombre.toLowerCase());
    } else {
        containerPedidos.innerHTML = "<p>Debes iniciar sesión para ver tus pedidos.</p>";
        return;
    }

    if (ordenes.length === 0) {
        containerPedidos.innerHTML = "<p>Aún no has realizado ningún pedido.</p>";
        return;
    }

    let tabla = `
        <table>
            <thead>
                <tr>
                    <th>Fecha</th>
                    <th>Detalle del Pedido</th>
                    <th>Lugar</th>
                    <th>Estado</th>
                </tr>
            </thead>
            <tbody>
    `;

    ordenes.forEach(o => {
        let estadoColor = o.estado === "Pendiente" ? "orange" : "green";
        let displayTotal = o.total ? `<strong>Costo Total: L. ${o.total.toFixed(2)}</strong>` : "";
        let lineasCombo = o.plato.split(" | ").map(x => `<li>&#8226; ${x}</li>`).join("");
        
        tabla += `
            <tr>
                <td>${o.fecha}</td>
                <td>
                    <ul style="padding-left:15px; margin-bottom:5px; list-style-type: none;">${lineasCombo}</ul>
                    ${o.notas ? '<small><em>Notas: ' + o.notas + '</em></small><br>' : ''}
                    ${displayTotal}
                </td>
                <td>${o.direccion}<br><small>Tel: ${o.telefono}</small></td>
                <td style="color:${estadoColor}; font-weight:bold;">${o.estado}</td>
            </tr>
        `;
    });

    tabla += `
            </tbody>
        </table>
    `;

    containerPedidos.innerHTML = tabla;
}
