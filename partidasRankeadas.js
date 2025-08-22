function calcularRank(vitorias, derrotas) {
    
  const saldoVitorias = vitorias - derrotas;
  let nivel;


  if (vitorias < 10) {
    nivel = "Ferro";
  } else if (vitorias >= 11 && vitorias <= 20) {
    nivel = "Bronze";
  } else if (vitorias >= 21 && vitorias <= 50) {
    nivel = "Prata";
  } else if (vitorias >= 51 && vitorias <= 80) {
    nivel = "Ouro";
  } else if (vitorias >= 81 && vitorias <= 90) {
    nivel = "Diamante";
  } else if (vitorias >= 91 && vitorias <= 100) {
    nivel = "Lendário";
  } else { // vitórias >= 101
    nivel = "Imortal";
  }


  return {
    saldo: saldoVitorias,
    nivel: nivel
  };
}

const jogador1 = calcularRank(120, 15);
console.log(`O Herói tem de saldo de ${jogador1.saldo} e está no nível de ${jogador1.nivel}`);

const jogador2 = calcularRank(45, 10);
console.log(`O Herói tem de saldo de ${jogador2.saldo} e está no nível de ${jogador2.nivel}`);

const jogador3 = calcularRank(5, 50);
console.log(`O Herói tem de saldo de ${jogador3.saldo} e está no nível de ${jogador3.nivel}`);