// Crear una funcion que permita juntar varias nombres de clases para React.
// Esto es para que cada objeto ques se pase y sea verdadero, se incluiran dentro los nombres de clases de los elementos
export function classNames(...args: any[]): string {
    return args.filter(Boolean).join(" ");
}