///ejercicio #09
function ordenenelalfabeto(alice: string[]): string[] {
  alice.sort();
  return alice;
}

const palabras = ['Claudia', 'es', 'muy', 'cute'];
ordenenelalfabeto(palabras);

console.log(palabras);

///ejercicio 12
const arisu = (array: string[]): void => {
  array.splice(2, 1); 
};

const kdramas: string[] = ['Business Proposal','Squid Game','My Demon','Vincenzo','Crash Landing on You','Goblin'];
arisu(kdramas);

console.log(kdramas);


///ejercicio 16
const conceros = (): number[] => new Array(5).fill(0);

const aram = conceros();
console.log(aram); 

///ejercicio #19
function giones(aja: string[]): string {
    return aja.join('-');
}

let gatabajolalluvia: string[]= ['francisco','es','un','gato','que','le','gusta','la','comida'];
console.log(giones(gatabajolalluvia));

///ejercicio #20
const haceaaa = (yoquese: string): string[] => {
  return Array.from(yoquese);
};

let l: string = "ya me dio vaina alice in bordeland";
console.log(haceaaa(l));


///ejercicio #23
function holaperdida(texto: string): boolean {
  return texto.startsWith("Hola");
}
console.log(holaperdida("Hola perdida soy yo el ex amor de tu vida"));  

///ejercicio #24
const terminaconmigo = (url: string): boolean => 
  url.endsWith(".com");

console.log(terminaconmigo("google.com"));

///ejercicio #25
function catanddog(butter: string): string {
  return butter.toUpperCase();
}
let dynamite: string = "dynaaaanana eh dynaaaaana eh";
console.log(catanddog(dynamite));

///ejercicio #26
function blackpink(twice: string): string {
  return twice.toLowerCase();
}

let redvelvet: string = "MAMAZOTA TA OTA TA TA";
console.log(blackpink(redvelvet));

///EJERCICIO #27
function icecream(pop: string): string {
  return pop.trim();
}

let ddu_ddu: string = "       yO no se manana yo no se manana si estaremos juntos si se acaba el mundo         ";
console.log(icecream(ddu_ddu));

///ejercicio #28
const given_taken = (jayelamordemivida: string): string => {
  return jayelamordemivida.repeat(3);
};

let fever: string = "Jusepi la vida no es facil jusepi";
console.log(given_taken(fever));

///ejercicio #29
function jungkook(v: string, jimin: string, jin: string): string {
  return v.replace(jimin, jin);
}

let rm: string = "yo no quiero estudiar mas esto estoy cansada";
console.log(jungkook(rm, "estudiar", "aprender"));

///ejercicio #30
const fancy = (cheerup: string): string[] => {
  return cheerup.split(" ");
};

let yesoryes: string = "ella le gusta la gasolina dame mas gasolina";
console.log(fancy(yesoryes));

