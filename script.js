const searchInput = document.getElementById("search-input");
const searchBtn = document.getElementById("search-button");
const clearBtn = document.getElementById("clear-button");
const creatureName = document.getElementById("creature-name");
const creatureId = document.getElementById("creature-id");
const creatureWeight = document.getElementById("weight");
const creatureHeight = document.getElementById("height");
const creatureTypes = document.getElementById("types");
const hp = document.getElementById("hp");
const attack = document.getElementById("attack");
const defense = document.getElementById("defense");
const specialAttack = document.getElementById("special-attack");
const specialDefense = document.getElementById("special-defense");
const speed = document.getElementById("speed");

const getCreature = async () => {
  try{
  const creatureNameOrId = searchInput.value.toLowerCase();
    const res = await fetch(`https://rpg-creature-api.freecodecamp.rocks/api/creature/${creatureNameOrId}`);
    const data = await res.json();
    console.log(data);
    setCreaturesInfo(data);
  } catch (err) {
    alert("Creature not found");
    console.log(err);
  }
}

const setCreaturesInfo = data => {
const { name, id, weight, height, types, stats } = data;
  
   if (!data) {
    alert("Creature data not available.");
    return;
  }

  creatureName.textContent = `${name[0].toUpperCase() + name.slice(1)}`;
  creatureId.textContent = `#${id}`;
  creatureWeight.textContent = `Weight: ${weight}`;
  creatureHeight.textContent = `Height: ${height}`;
  hp.textContent = stats[0].base_stat;
  attack.textContent = stats[1].base_stat;
  defense.textContent = stats[2].base_stat;
  specialAttack.textContent = stats[3].base_stat;
  specialDefense.textContent = stats[4].base_stat;
  speed.textContent = stats[5].base_stat;
  if (types.length === 1){
  creatureTypes.innerHTML = `<span>${types.map(typeInfo => typeInfo.name).join(', ').toUpperCase()}</span>`;}
  else{creatureTypes.innerHTML = `<span>${types.map(typeInfo => typeInfo.name.toUpperCase())[0]}</span> <span>${types.map(typeInfo => typeInfo.name.toUpperCase())[1]}</span>`}
};

  searchBtn.addEventListener('click', e => {
  e.preventDefault();
  getCreature()
  });

searchInput.addEventListener('keydown', e => {
  if(e.key === "Enter") {searchBtn.click()}
});

clearBtn.addEventListener('click', () => {
  searchInput.value = '';
  creatureName.textContent = '';
  creatureId.textContent = '';
  creatureWeight.textContent = '';
  creatureHeight.textContent = '';
  creatureTypes.innerHTML = '';
  hp.textContent = '';
  attack.textContent = '';
  defense.textContent = '';
  specialAttack.textContent = '';
  specialDefense.textContent = '';
  speed.textContent = '';
});
