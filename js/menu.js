window.valleArriba = window.valleArriba || {};

document.addEventListener("DOMContentLoaded", function () {
    const platillos = [
        { id: "desayuno", nombre: "Desayuno Típico", precio: 130, categoria: "comida", imagen: "img/desayuno.webp", descripcion: "Huevos, frijoles, queso, aguacate, mantequilla y tortillas." },
        { id: "baleada", nombre: "Baleada Especial", precio: 20, categoria: "comida", imagen: "img/baleada.webp", descripcion: "Tortilla de harina con frijoles, queso, mantequilla." },
        { id: "catrachitas", nombre: "Catrachitas", precio: 35, categoria: "comida", imagen: "img/catrachitas.webp", descripcion: "Catrachitas con carne molida o huevo hervido." },
        { id: "pancakes", nombre: "Pancakes", precio: 75, categoria: "comida", imagen: "img/pancakes.webp", descripcion: "Tres pancakes esponjosos con miel y mantequilla." },
        { id: "huevos-rancheros", nombre: "Huevos Rancheros", precio: 85, categoria: "comida", imagen: "img/huevos-rancheros.webp", descripcion: "Huevos fritos sobre tortilla bañados en salsa de tomate." },
        { id: "tamal", nombre: "Tamal hondureño", precio: 45, categoria: "comida", imagen: "img/tamal.webp", descripcion: "Tamal con carne de cerdo o pollo." },
        { id: "sandwich", nombre: "Sándwich Clásico", precio: 60, categoria: "comida", imagen: "img/sandwich.webp", descripcion: "Sándwich con jamón, queso, lechuga y tomate." },
        { id: "avena", nombre: "Avena con Leche", precio: 45, categoria: "comida", imagen: "img/avena.webp", descripcion: "Avena caliente con canela." },
        { id: "camarones", nombre: "Camarones Especiales", precio: 230, categoria: "comida", imagen: "img/camarones.webp", descripcion: "Camarones con frijoles, ensalada, queso, arroz y tajadas." },
        { id: "pollo-horno", nombre: "Pollo al Horno", precio: 180, categoria: "comida", imagen: "img/pollo-horno.webp", descripcion: "Pollo horneado con arroz y ensalada." },
        { id: "carne-plancha", nombre: "Carne de Res a la Plancha", precio: 210, categoria: "comida", imagen: "img/filete-a-la-plancha.webp", descripcion: "Fino corte a la plancha con frijoles, ensalada, arroz." },
        { id: "pescado-frito", nombre: "Pescado Frito", precio: 210, categoria: "comida", imagen: "img/pescado-frito.webp", descripcion: "Pescado entero frito acompañado de arroz, tajadas y ensalada." },
        { id: "pollo-frito", nombre: "Pollo Frito (Chuco)", precio: 120, categoria: "comida", imagen: "img/pollo-frito.webp", descripcion: "Piezas de pollo fritas con papas fritas y repollo." },
        { id: "chuleta", nombre: "Chuleta de Cerdo", precio: 190, categoria: "comida", imagen: "img/chuleta.webp", descripcion: "Chuleta frita con frijoles, ensalada, queso, arroz y tajadas." },
        { id: "costilla", nombre: "Costilla de Res en Coco", precio: 180, categoria: "comida", imagen: "img/costilla.webp", descripcion: "Costilla de res en coco con ensalada, queso, arroz y guineo." },
        { id: "cerdo-agridulce", nombre: "Costilla de Cerdo Agridulce", precio: 190, categoria: "comida", imagen: "img/cerdo-agridulce.webp", descripcion: "Costilla de cerdo agridulce con ensalada, queso." },
        { id: "lengua", nombre: "Lengua de Res a la Plancha", precio: 190, categoria: "comida", imagen: "img/lengua.webp", descripcion: "Lengua a la plancha con frijoles, ensalada, queso, arroz." },
        { id: "sopa-pollo", nombre: "Sopa de Pollo", precio: 165, categoria: "comida", imagen: "img/sopa-pollo.webp", descripcion: "Caldo de pollo con verduras, fideos y papa" },
        { id: "sopa-mariscos", nombre: "Sopa de Mariscos", precio: 265, categoria: "comida", imagen: "img/logo.webp", descripcion: "Camarones, conchas y cangrejo en caldo de tomate" },
        { id: "sopa-res", nombre: "Sopa de Res", precio: 165, categoria: "comida", imagen: "img/sopa-res.webp", descripcion: "Con yuca, plátano verde y chile dulce." },
        { id: "sopa-frijoles", nombre: "Sopa de Frijoles", precio: 165, categoria: "comida", imagen: "img/logo.webp", descripcion: "Frijoles enteros con chicharrón y crema" },
        { id: "pupusas", nombre: "Pupusas (x2)", precio: 60, categoria: "comida", imagen: "img/pupusas.webp", descripcion: "Dos pupusas de queso y frijoles servidas con curtido." },
        { id: "nachos", nombre: "Nachos con Queso", precio: 85, categoria: "comida", imagen: "img/nachos.webp", descripcion: "Totopos con queso derretido, jalapeños y crema ácida." },
        { id: "platano", nombre: "Plátano Frito", precio: 45, categoria: "comida", imagen: "img/platano-frito.webp", descripcion: "Plátano maduro frito acompañado de crema y frijoles." },
        { id: "yuca", nombre: "Yuca con Chicharrón", precio: 70, categoria: "comida", imagen: "img/yuca-frita.webp", descripcion: "Yuca frita crujiente con chicharrón y curtido de repollo." },
        { id: "anafre", nombre: "Anafre", precio: 120, categoria: "comida", imagen: "img/anafre.webp", descripcion: "Anafre de Frijoles, quesillo y chorizo." },
        { id: "jugo", nombre: "Jugo Natural", precio: 50, categoria: "bebida", imagen: "img/logo.webp", descripcion: "Naranja, sandía, melón o piña." },
        { id: "cafe", nombre: "Café Negro", precio: 25, categoria: "bebida", imagen: "img/logo.webp", descripcion: "Café hondureño recién preparado." },
        { id: "cafe-leche", nombre: "Café con Leche", precio: 25, categoria: "bebida", imagen: "img/logo.webp", descripcion: "Café con leche caliente o fría." },
        { id: "agua", nombre: "Agua Pura 600ml", precio: 10, categoria: "bebida", imagen: "img/logo.webp", descripcion: "Botella de agua purificada." },
        { id: "refresco", nombre: "Refresco Desechable", precio: 30, categoria: "bebida", imagen: "img/logo.webp", descripcion: "Refrescos de soda clásicos." },
        { id: "refresco-2l", nombre: "Refresco 2L", precio: 55, categoria: "bebida", imagen: "img/logo.webp", descripcion: "Refresco desechable tamaño familiar." },
        { id: "pinol", nombre: "Pinol", precio: 35, categoria: "bebida", imagen: "img/pinol.webp", descripcion: "Bebida tradicional de maíz." }
    ];

    localStorage.setItem("platillos", JSON.stringify(platillos));
    const selectPlatoViejo = document.getElementById("plato");
    if (selectPlatoViejo) {
        window.valleArriba.poblarSelects(selectPlatoViejo, null);
    }
});
window.valleArriba.poblarSelects = function(selectComida, selectBebida) {
    let dbPlatillos = JSON.parse(localStorage.getItem("platillos")) || [];
    
    if (selectComida) {
        selectComida.innerHTML = '<option value="">-- Sin Plato (Cero) --</option>';
        dbPlatillos.filter(p => p.categoria === 'comida').forEach(platillo => {
            let option = document.createElement("option");
            option.value = platillo.id;
            option.setAttribute("data-precio", platillo.precio);
            option.textContent = `${platillo.nombre} (L. ${platillo.precio})`;
            selectComida.appendChild(option);
        });
    }

    if (selectBebida) {
        selectBebida.innerHTML = '<option value="">-- Sin Bebida (Opcional) --</option>';
        dbPlatillos.filter(p => p.categoria === 'bebida').forEach(platillo => {
            let option = document.createElement("option");
            option.value = platillo.id;
            option.setAttribute("data-precio", platillo.precio);
            option.textContent = `${platillo.nombre} (L. ${platillo.precio})`;
            selectBebida.appendChild(option);
        });
    }
};
