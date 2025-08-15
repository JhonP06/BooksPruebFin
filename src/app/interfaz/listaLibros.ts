export interface Libros {
    key?: string; // Propiedad opcional para la clave única en Firebase
    titulo: string;
    autor: string;
    anio: number;
    precio: string;
}