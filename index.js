// Funcionalidades requeridas
// 1 Mostrar todos los productos con sus datos principales. -
// 2 Mostrar productos con stock bajo usando filter(). -
// 3 Mostrar productos agotados usando filter(). 
// 4 Crear una lista de nombres y precios usando map(). 
// 5 Calcular el valor total del inventario usando reduce(). 
// 6 Calcular el total de ventas usando reduce(). 
// 7 Ordenar productos por precio usando sort(). 
// 8 Buscar un producto específico por nombre usando find(). 
// 9 Verificar si existen productos agotados con some() y si todos tienen stock con every().
// 10 Clasificar productos por rango de precio con switch.
// 11 Construir un menú con while para ejecutar opciones hasta salir.

const productos = [
	{id: 1, nombre: "Celular", categoria: "Telefonía", precio: 1200000 , stock: 15, ventas: 16},
	{id: 2, nombre: "Portatil", categoria: "Computación", precio: 3000000, stock: 30, ventas: 20},
	{id: 3, nombre: "Audífonos", categoria: "Accesorios", precio: 30000, stock: 0, ventas: 30},
	{id: 4, nombre: "Tablet", categoria: "Computación", precio: 800000, stock: 13, ventas: 15},
	{id: 5, nombre: "USB", categoria: "Accesorios", precio: 35000, stock: 0, ventas: 28}
];
console.table(productos);

//Stock bajo
const productos_bajos = productos.filter((producto) => producto.stock <= 15);
console.log("Tabla de los productos bajos en stock:");
console.table(productos_bajos);

//Productos agotados
const productos_agotados = productos.filter((producto) => producto.stock === 0);
console.log("Tabla de los prductos sin stock");
console.table(productos_agotados);

//Lista nueva
const Lista_n_p = productos.map(producto => ({
    nombre: producto.nombre,
    precio: producto.precio
}));
console.log(Lista_n_p);

//Valor inventario
const inventario = productos.reduce((total, producto) => (total + (producto.stock * producto.precio)), 0);
console.log("Este es el valor total del inventario: " + inventario.toLocaleString());

//Calcular total de ventas
const total_ventas = productos.reduce((total, producto) => total + producto.ventas, 0);
console.log("Este es el total del ventas: " + total_ventas);

//Ordenar Productos
const orden_precios = [...productos].sort((a, b) => a.precio - b.precio);
console.log("Tabla de los productos ordenados por precio, de Menor a Mayor: ")
console.table(orden_precios)

//Buscar nombre
const prod_especifico = productos.find(producto => producto.nombre === "Tablet");
console.log("Tabla sobre producto especifico: ")
console.table(prod_especifico)

//9. Verificación de productos
function verificarInventario() {
    // some: ¿Hay AL MENOS UN producto agotado?
    const pro_agotados = productos.some(producto => producto.stock === 0);
    
    // every: ¿TODOS tienen stock (mayor a 0)?
    const pro_stock = productos.every(producto => producto.stock > 0);
    
    console.log("--- REPORTE DE INVENTARIO ---");
    console.log(`¿Hay productos agotados?: ${pro_agotados ? "Sí" : "No"}`);
    console.log(`¿El stock está completo?: ${pro_stock ? "Sí" : "No"}`);

    const agotados = productos.filter(producto => producto.stock === 0);
    if (agotados.length > 0) {
        console.log(`Se encontraron ${agotados.length} productos agotados:`);
        console.table(agotados);
    };
   //length ayuda a ver la cantidad de productos agotados
};
console.table(verificarInventario());


//Clasificar Productos por rango
function clasificarPrecio(precio) {
	switch (true) {
		case (precio < 50000):
			return "Económico";
		case (precio < 1000000):
			return "Medio";
		default:
			return "Alto";
	}
}

productos.forEach(producto => {
	console.log(producto.nombre + ": " + clasificarPrecio(producto.precio));
});


//Construir menu de varias opciones
const readline = require("readline");
const rl = readline.createInterface({
	input: process.stdin,
	output: process.stdout
});

function mostrarMenu() {
	console.log("\nMENÚ:");
	console.log("1. Ver productos");
	console.log("2. Ver productos sin stock");
	console.log("3. Ver productos más vendidos");
	console.log("4. Salir");

	rl.question("Elige una opción: ", (opcion) => {

		switch (opcion) {
			case "1":
				console.table(productos);
				break;

			case "2":
				console.table(productos.filter(p => p.stock === 0));
				break;

			case "3":
				console.table(productos.filter(p => p.ventas > 20));
				break;

			case "4":
				console.log("Saliendo...");
				rl.close();
				return;

			default:
				console.log("Opción inválida");
		}

		mostrarMenu(); // vuelve a mostrar el menú
	});
}

mostrarMenu();