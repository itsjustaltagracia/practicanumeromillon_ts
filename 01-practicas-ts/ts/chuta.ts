///ejercicio #01
const duplicar = (numeros: number[]): number[] => numeros.map(n => n * 2);

const mi = [1, 2, 3];
const resultado = duplicar(mi);

console.log(resultado);

///ejercicio #02
const sacarpares = (numeros: number[]): number[] => numeros.filter(n => n % 2 === 0);

const numeros = [1, 2, 3, 4, 5, 6];
const onlypares = sacarpares(numeros);

console.log(onlypares); 

///ejercicio #03
const sumap = (numeros: number[]): number => numeros.reduce((total, num) => total + num, 0);

const mir= [1, 2, 3, 4, 5];
const total = sumap(mir);

console.log(total); 

///ejercicio #04
const indice = (elementos: any[]): void => {
  elementos.forEach((el, i) => {
    console.log('Índice: ' + i + ', Elemento: ' + el);
  });
};

const colores = ['rojo', 'azul', 'verde'];
indice(colores);

///ejercicio #06
const negativoslikeme = (numeros: number[]): boolean => numeros.some(n => n < 0);
const rueba = [1, 5, -2, 8];
console.log(negativoslikeme(rueba)); 


///ejercicio #07
const mayoresque = (numeros: number[]): boolean => numeros.every(n => n > 10);
const mirn = [82, 50, 20];
console.log(mayoresque(mirn)); 

