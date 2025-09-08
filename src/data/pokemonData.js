import * as attack from "./attackData";

export const typhlosion = {
  name: "Typhlosion",
  type_1: "Feu",
  level: 80,
  pv: 78,
  atq: 84,
  def: 78,
  spa: 109,
  spdef: 85,
  spd: 100,
  attack: [attack.flamethrower, attack.dynamic_punch, attack.fire_blast, attack.hyper_beam],
  sprite: "/sprites/typhlosion.gif"
};

export const donphan = {
  name: "Donphan",
  type_1: "Sol",
  level: 77,
  pv: 90,
  atq: 120,
  def: 120,
  spa: 60,
  spdef: 60,
  spd: 50,
  attack: [attack.earthquake, attack.rollout, attack.body_slam, attack.rest],
  sprite: "/sprites/donphan.gif"
};

export const suicune = {
  name: "Suicune",
  type_1: "Eau",
  level: 81,
  pv: 100,
  atq: 75,
  def: 115,
  spa: 90,
  spdef: 115,
  spd: 85,
  attack: [attack.surf, attack.rain_dance, attack.hydro_pump, attack.ice_beam],
  sprite: "/sprites/suicune.gif"
};

export const dragonite = {
  name: "Dracolosse",
  type_1: "Dragon",
  type_2: "Vol",
  level: 78,
  pv: 91,
  atq: 134,
  def: 95,
  spa: 100,
  spdef: 100,
  spd: 80,
  attack: [attack.hyper_beam, attack.extreme_speed, attack.thunderbolt, attack.thunder_wave],
  sprite: "/sprites/dragonite.gif"
};

export const gyarados = {
  name: "Léviator",
  type_1: "Eau",
  type_2: "Vol",
  level: 79,
  pv: 95,
  atq: 125,
  def: 79,
  spa: 60,
  spdef: 100,
  spd: 81,
  attack: [attack.hydro_pump, attack.double_edge, attack.thunder, attack.hidden_power_flying],
  sprite: "/sprites/gyarados.gif"
};

export const togekiss = {
  name: "Togetic",
  type_1: "Normal",
  type_2: "Vol",
  level: 76,
  pv: 55,
  atq: 40,
  def: 85,
  spa: 80,
  spdef: 105,
  spd: 40,
  attack: [attack.psychic, attack.double_edge, attack.rest, attack.sleep_talk],
  sprite: "/sprites/togekiss.gif"
};

export const pikachu = {
  name: "Pikachu",
  type_1: "Electrik",
  level: 81,
  pv: 35,
  atq: 55,
  def: 40,
  spa: 50,
  spdef: 50,
  spd: 90,
  attack: [attack.thunderbolt, attack.charm, attack.quick_attack, attack.thunder],
  sprite: "/sprites/pikachu.gif"
};

export const snorlax = {
  name: "Ronflex",
  type_1: "Normal",
  level: 75,
  pv: 160,
  atq: 110,
  def: 65,
  spa: 65,
  spdef: 110,
  spd: 30,
  attack: [attack.body_slam, attack.rest, attack.snore, attack.amnesia],
  sprite: "/sprites/snorlax.gif"
};

export const espeon = {
  name: "Mentali",
  type_1: "Psy",
  level: 73,
  pv: 65,
  atq: 65,
  def: 60,
  spa: 135,
  spdef: 95,
  spd: 130,
  attack: [attack.meteor, attack.reflect, attack.mud_slap, attack.psychic],
  sprite: "/sprites/espeon.gif"
};

export const charizard = {
  name: "Dracaufeu",
  type_1: "Feu",
  type_2: "Vol",
  level: 77,
  pv: 78,
  atq: 84,
  def: 78,
  spa: 109,
  spdef: 85,
  spd: 100,
  attack: [attack.wing_attack, attack.fire_spin, attack.slash, attack.flamethrower],
  sprite: "/sprites/charizard.gif"
};

export const blastoise = {
  name: "Tortank",
  type_1: "Eau",
  level: 77,
  pv: 79,
  atq: 83,
  def: 100,
  spa: 85,
  spdef: 105,
  spd: 78,
  attack: [attack.surf, attack.rain_dance, attack.blizzard, attack.whirlpool],
  sprite: "/sprites/blastoise.gif"
};

export const venusaur = {
  name: "Florizarre",
  type_1: "Plante",
  type_2: "Poison",
  level: 77,
  pv: 80,
  atq: 82,
  def: 83,
  spa: 100,
  spdef: 100,
  spd: 80,
  attack: [attack.giga_drain, attack.zenith, attack.synthesis, attack.solar_beam],
  sprite: "/sprites/venusaur.gif"
};

export const pokemonData = [
  typhlosion,
  donphan,
  suicune,
  dragonite,
  gyarados,
  togekiss,
  pikachu,
  snorlax,
  espeon,
  charizard,
  blastoise,
  venusaur
];
