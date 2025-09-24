let pontos = 0;
let provas = 0;
while (pontos < 7) {
  provas++;
  pontos += 2;
  console.log(`Prova ${provas}: total = ${pontos} pontos`);
}
console.log(`Passou com média suficiente após ${provas} provas.`);


let estoque = 100;
let dia = 0;
while (estoque > 0) {
  dia++;
  estoque -= 7;
  if (estoque < 0) estoque = 0;
  console.log(`Dia ${dia}: estoque restante = ${estoque}`);
}
console.log("Estoque zerado.");

let gasto = 0;
let compras = 0;
while (gasto < 300) {
  compras++;
  gasto += 50;
  console.log(`Compra ${compras}: total gasto R$ ${gasto}`);
}
console.log("Gastou R$300.");

let poupado = 0;
let meses = 0;
while (poupado < 2000) {
  meses++;
  poupado += 200;
  console.log(`Mês ${meses}: acumulado R$ ${poupado}`);
}
console.log("Meta alcançada!");

let distancia = 0;
let trecho = 0;
while (distancia < 3000) {
  trecho++;
  distancia += 500;
  console.log(`Trecho ${trecho}: já percorreu ${distancia} km`);
}
console.log("Avião chegou ao destino.");

let tanque = 60;
let viagem = 0;
while (tanque > 0) {
  viagem++;
  tanque -= 8;
  if (tanque < 0) tanque = 0;
  console.log(`Viagem ${viagem}: combustível restante = ${tanque}L`);
}
console.log("Tanque vazio.");

let paginas = 120;
let lidas = 0;
let diaLeitura = 0;
while (lidas < paginas) {
  diaLeitura++;
  lidas += 7;
  if (lidas > paginas) lidas = paginas;
  console.log(`Dia ${diaLeitura}: já leu ${lidas}/${paginas} páginas`);
}
console.log("Livro terminado!");

let alunos = 35;
while (alunos > 0) {
  console.log(`Aluno saiu. Restam ${alunos - 1} na sala.`);
  alunos--;
}
console.log("Sala vazia.");

let mensagens = 0;
while (mensagens < 50) {
  mensagens += 5;
  console.log(`Mensagens enviadas: ${mensagens}`);
}
console.log("50 mensagens enviadas.");

let pecas = 0;
let horas = 0;
while (pecas < 120) {
  horas++;
  pecas += 12;
  console.log(`Hora ${horas}: já produziu ${pecas} peças`);
}
console.log("Meta de 120 peças atingida.");
