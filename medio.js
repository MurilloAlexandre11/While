let vidas = 3;
let erro = 0;
while (vidas > 0) {
  erro++;
  vidas--; 
  console.log(`Erro ${erro}: vidas restantes = ${vidas}`);
}
console.log("Jogo acabou.");

let bateria = 100;
let horas = 0;
while (bateria > 0) {
  horas++;
  bateria -= 10;
  if (bateria < 0) bateria = 0;
  console.log(`Depois de ${horas}h: bateria = ${bateria}%`);
}
console.log("Celular desligou.");

let fatias = 8;
let fatiaComida = 0;
while (fatiaComida < fatias) {
  fatiaComida++;
  console.log(`Fatias comidas: ${fatiaComida}/${fatias}`);
}
console.log("A pizza acabou.");

let refrigerantes = 20;
let vendidos = 0;
while (vendidos < refrigerantes) {
  vendidos++;
  console.log(`Vendidos: ${vendidos}/${refrigerantes}`);
}
console.log("Sem refrigerantes.");

const minutosPorDia = 30;
const diasMeta = 7;
let dia = 0;
while (dia < diasMeta) {
  dia++;
  console.log(`Dia ${dia}: estudei ${minutosPorDia} minutos`);
}
console.log("Meta semanal concluída.");

let saldo = 500;
const saque = 50;
let nSaques = 0;
while (saldo > 0) {
  nSaques++;
  saldo -= saque;
  if (saldo < 0) saldo = 0;
  console.log(`Saque ${nSaques}: saldo restante R$ ${saldo.toFixed(2)}`);
}
console.log("Saldo zerado.");

const lugares = 40;
let passageiros = 0;
while (passageiros < lugares) {
  passageiros++;
  console.log(`Passageiro entrou. Total: ${passageiros}/${lugares}`);
}
console.log("Ônibus lotado.");

const capacidade = 10;
let litros = 0;
while (litros < capacidade) {
  litros++;
  console.log(`Adicionado 1L. Volume atual: ${litros}L/${capacidade}L`);
}
console.log("Balde cheio.");

const meta = 1000;
const poupancaPorMes = 100;
let acumulado = 0;
let meses = 0;
while (acumulado < meta) {
  meses++;
  acumulado += poupancaPorMes;
  console.log(`Mês ${meses}: acumulado R$ ${acumulado.toFixed(2)}`);
}
console.log(`Meta atingida em ${meses} meses.`);

const kmPorLitro = 10;
const litrosDisponiveis = 5;
let litrosUsados = 0;
let kmPercorridos = 0;
while (litrosUsados < litrosDisponiveis) {
  litrosUsados++;
  kmPercorridos += kmPorLitro;
  console.log(`Após ${litrosUsados}L: percorreu ${kmPercorridos} km`);
}
console.log(`Total: ${kmPercorridos} km com ${litrosDisponiveis} litros.`);

