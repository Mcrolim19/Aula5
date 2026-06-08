//LAÇOS
console.log("Olá")
console.log("Olá")
console.log("Olá")
console.log("Olá")
console.log("Olá")
console.clear()
/*LAÇO DE REPETIÇÃO - FOR
 ESTRUTURA:
 for(inicio; condição!incrementaçao)
 */
//ESCREVER OLA 5 VEZES
for(let inicio = 1; inicio <= 5; inicio = inicio+1){
    console.log("Olá")
}
//MOSTRANDO NUMEROS:
//MOSTRE ATÉ 10
for(let numero = 1 ; numero <=10; numero = numero +1){
    console.log(numero)
}
console.log("terminou");
console.clear()
for(let numero = 2; numero <=20;  numero = numero +2){
    console.log(numero)
}
console.clear()
 
  for(let cronometro = 60;cronometro >= 0; cronometro = cronometro -1){
    console.log(`A bomba vai explodir em $ {cronometro}`)
  }
  //WILE = ENQUANTO
  /*
   WHILE EXECUTA O BLOCO DE CODIGO, ENQUANTO A CONDIÇAO FOR VERDADEIRA 

   */
  let contador = 1
   while(contador <= 5){
     console.log("tudo bem")
     contador = contador + 1
   }
   console.log("acabou")
   console.clear()
   let contagem = 1
   while ( contagem <= 10){
    console.log(contagem)
    contagem = contagem + 1
   }
   //CALCULADORA
   let inicioCalculadora = 1
   let numero5= 5

   wile (inicioCalculadora <= 10){
    let resultado = numero5 * inicioCalculadora
    console.log(` o resultado de ${numero} x ${inicioCalculadora} é ${resultado}`)
    inicioCalculadora = inicioCalculadora + 1
   }