let nome = "Samuel";
let tipo = "Herói";
let poder = 20;
let inteligencia = 30;
let magia = 15;

if (poder <= 15 && inteligencia <= 15 && magia <= 15) {
    console.log(`O ${tipo} ${nome} não é muito forte, nem inteligente, muito menos mágico. Treine mais!`);
} 
else if (poder > 15 && inteligencia <= 15 && magia <= 15) {
    console.log(`O ${tipo} ${nome} está forte, mas não é muito inteligente nem mágico. Treine mais!`);
} 
else if (poder > 15 && inteligencia > 15 && magia < 15) {
    console.log(`O ${tipo} ${nome} está forte e inteligente, mas não é mágico. Talvez seja melhor treinar mais para enfrentar o boss.`);
} 
else if (poder > 15 && inteligencia > 15 && magia >= 15) {
    console.log(`O ${tipo} ${nome} está forte, inteligente e mágico. Pode enfrentar o boss!`);
} 
else {
    console.log("Ocorreu um erro na classificação.");
}
