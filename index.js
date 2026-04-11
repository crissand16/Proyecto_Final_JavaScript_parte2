// Funcionalidades requeridas
// 1 Mostrar todos los productos con sus datos principales. 
// 2 Mostrar productos con stock bajo usando filter(). 
// 3 Mostrar productos agotados usando filter(). 
// 4 Crear una lista de nombres y precios usando map(). 
// 5 Calcular el valor total del inventario usando reduce(). 
// 6 Calcular el total de ventas usando reduce(). -
// 7 Ordenar productos por precio usando sort(). -
// 8 Buscar un producto específico por nombre usando find().
// 9 Verificar si existen productos agotados con some() y si todos tienen stock con every().
// 10Clasificar productos por rango de precio con switch.
// 11Construir un menú con while para ejecutar opciones hasta salir.

const productos = [
	{id: 1, nombre: "Celular", categoria: "Telefonía", precio: 1200000 , stock: 15, ventas: 16},
	{id: 2, nombre: "Portatil", categoria: "Computación", precio: 3000000, stock: 30, ventas: 20},
	{id: 3, nombre: "Audífonos", categoria: "Accesorios", precio: 30000, stock: 0, ventas: 30},
	{id: 4, nombre: "Tablet", categoria: "Computación", precio: 800000, stock: 13, ventas: 15},
	{id: 5, nombre: "USB", categoria: "Accesorios", precio: 35000, stock: 0, ventas: 28}
];
console.table(productos);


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