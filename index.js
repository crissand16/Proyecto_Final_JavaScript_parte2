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
console.log("Este es el valor total del inventario" + inventario.toLocaleString());
