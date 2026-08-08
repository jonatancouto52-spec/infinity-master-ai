import { rollDice } from "./dice";

export class Character {
  constructor(name, characterClass) {
    this.name = name;
    this.class = characterClass;

    this.level = 1;
    this.experience = 0;

    this.attributes = this.generateAttributes();

    this.hp = this.calculateHP();
    this.mana = this.calculateMana();
  }

  generateAttributes() {
  const attributes = {
    strength: rollDice(6),
    dexterity: rollDice(6),
    intelligence: rollDice(6),
    constitution: rollDice(6),
    wisdom: rollDice(6),
    charisma: rollDice(6),
  };

  if (this.class.mainAttribute === "strength") {
    attributes.strength = rollDice(10);
  }

  if (this.class.mainAttribute === "dexterity") {
    attributes.dexterity = rollDice(10);
  }

  if (this.class.mainAttribute === "intelligence") {
    attributes.intelligence = rollDice(12);
  }

  if (this.class.mainAttribute === "wisdom") {
    attributes.wisdom = rollDice(10);
  }

  return attributes;
}

  calculateHP() {
    return 10 + this.attributes.constitution;
  }

  calculateMana() {
    return 5 + this.attributes.intelligence;
  }
}