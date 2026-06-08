alert("Estou nos dias da semana, nas cores do arco-iris e nas notas musicais originais. Se voce me somar ao meu propio valor, viro duas semanas completas.")
let tentativas = 3
let numeroSecreto = 7
 while(tentativa => 0){
    let numero= Number(prompt("Qual é o numero de 1 a 10?"));
    
    if(numero == numeroSecreto){
        alert("Arcertou")
        break// para encerar o ciclo
    }else{
        tentativas = tentativas -1
        alert("Suas tentativas estão acabando!");
    }
    if(tentativas == 0){
        alert("Suas chances acabaram!!")
    }
}
