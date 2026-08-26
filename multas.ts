// Practica 1 - Descubriendo TypeScript
// Topico de Aplicaciones Web - Unidad I
// Jorge Cuevas Gastelum - 00000252274


type EstadoPrestamo = 'activo' | 'devuelto' | 'vencido';

interface Prestamo {
    multa: number;
    ejemplar: number;
    estado: EstadoPrestamo;
    socio?: string;
}

function calcularMulta(prestamo: Prestamo): number {
    const cargoFijo = 50;
    return prestamo.multa + cargoFijo;
}

function armarRecibo(prestamo: Prestamo): string {
    const nombre = prestamo.socio ?? 'Socio no registrado';
    const total = calcularMulta(prestamo);
    return `Recibo | Socio: ${nombre} | Ejemplar: ${prestamo.ejemplar} | Estado: ${prestamo.estado} | Total a pagar: $${total}`;
}

const prestamo: Prestamo = {
    multa: 350,
    ejemplar: 14,
    estado: 'vencido',
    socio: 'Jorge Cuevas',
};

const prestamoAnonimo: Prestamo = {
    multa: 120,
    ejemplar: 27,
    estado: 'activo',
};

console.log(armarRecibo(prestamo));
console.log(armarRecibo(prestamoAnonimo));
