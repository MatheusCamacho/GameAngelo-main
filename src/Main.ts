import { Guerreiro } from "./Guerreiro";
import { Priest } from "./Priest";
import PromptSync from "prompt-sync";

const prompt = PromptSync();

const personagens = [];
const nomes = ["Erick", "Matheus", "Manoela", "Julia", "Elinton"]; 

const totalPersonagens = 5; 
const totalGuerreiros = totalPersonagens - 1; 

for (let i = 0; i < totalGuerreiros; i++) {
  const nomeAleatorio = nomes.splice(Math.floor(Math.random() * nomes.length), 1)[0]; 
  personagens.push(new Guerreiro(nomeAleatorio));
}

const nomeSacerdote = nomes.splice(Math.floor(Math.random() * nomes.length), 1)[0];
personagens.push(new Priest(nomeSacerdote)); 

console.log("===== Personagens criados =====");
personagens.forEach((p) => console.log(`${p.nome} - Vida: ${p.vidaAtual}/${p.vidaMaxima}`));

while (personagens.length > 1) {
  console.log("\nTecle ENTER para rodar o próximo round...");
  require("prompt-sync")()();

  const atacanteIndex = Math.floor(Math.random() * personagens.length);
  let alvoIndex = Math.floor(Math.random() * personagens.length);

  while (atacanteIndex === alvoIndex) {
    alvoIndex = Math.floor(Math.random() * personagens.length);
  }

  const atacante = personagens[atacanteIndex];
  const alvo = personagens[alvoIndex];

  console.log(`${atacante.nome} está atacando ${alvo.nome}...`);
  atacante.atacar(alvo);

  if (alvo.vidaAtual <= 0) {
    console.log(`${alvo.nome} foi derrotado!`);
    personagens.splice(alvoIndex, 1);
  }

  console.log("\n===== Personagens vivos =====");
  personagens.forEach((p) => console.log(`${p.nome} - Vida: ${p.vidaAtual}/${p.vidaMaxima}`));
}

console.log(`\nO vencedor foi ${personagens[0].nome}!`);
