
export const thunderbolt = {
  name: "Tonnerre",
  category: "Spéciale",
  type: "Electrick",
  power: 90,
  accuracy: 100,
  is_offensive: true,
  second_effect: ["paralyze"],
  chances: 10,
  pp: 10,
  priority: 0,
  description: "Une forte décharge électrique qui peut  rarement paralyser l'adversaire.",
}

export const charm = {
  name: "Charme",
  category: "Support",
  type: "Normal",
  power: 0,
  accuracy: 100,
  is_offensive: false,
  second_effect: ["atk_down_2"],
  chances: 100,
  pp: 25,
  priority: 0,
  description: "Un charme qui réduit l'attaque de l'adversaire.",
}

export const quick_attack = {
  name: "Vive-attaque",
  category: "Physique",
  type: "Normal",
  power: 40,
  accuracy: 100,
  is_offensive: true,
  second_effect: [],
  chances: 0,
  pp: 30,
  priority: 1,
  description: "Une attaque rapide qui permet d'attaquer en premier.",
}

export const thunder = {
  name: "Fatal-Foudre",
  category: "Spéciale",
  type: "Electrick",
  power: 110,
  accuracy: 70,
  is_offensive: true,
  second_effect: ["paralyze", "never_miss_under_rain"],
  chances: 30,
  pp: 5,
  priority: 0,
  description: "Un éclair puissant qui peut paralyser l'adversaire.",
}

export const body_slam = {
  name: "Plaquage",
  category: "Physique",
  type: "Normal",
  power: 85,
  accuracy: 100,
  is_offensive: true,
  second_effect: ["paralyze"],
  chances: 30,
  pp: 15,
  priority: 0,
  description: "Le lanceur s'écrase sur l'adversaire, ce qui peut le paralyser.",
}

export const rest = {
  name: "Repos",
  category: "Support",
  type: "Psy",
  power: 0,
  accuracy: 100,
  is_offensive: false,
  second_effect: ["heal", "heal_status"],
  chances: 100,
  pp: 10,
  priority: 0,
  description: "Le lanceur se repose, récupère tous ses PV et soigne ses statuts anormaux. Endors le lanceur pour 1 à 5 tours.",
}

export const snore = {
  name: "Ronflement",
  category: "Spéciale",
  type: "Normal",
  power: 50,
  accuracy: 100,
  is_offensive: true,
  second_effect: ["need_self_sleep"],
  chances: 100,
  pp: 15,
  priority: 0,
  description: "Un son puissant qui ne peut être utilisé que si le lanceur est endormi. Peut réveiller le lanceur.",
}

export const amnesia = {
  name: "Amnésie",
  category: "Support",
  type: "Psy",
  power: 0,
  accuracy: 100,
  is_offensive: false,
  second_effect: ["spdef_up_2"],
  chances: 100,
  pp: 20,
  priority: 0,
  description: "Le lanceur oublie ses soucis, augmentant sa défense spéciale de deux niveaux.",
}

export const meteor = {
  name: "Météore",
  category: "Spéciale",
  type: "Normal",
  power: 60,
  accuracy: 100,
  is_offensive: true,
  second_effect: ["never_miss"],
  chances: 100,
  pp: 20,
  priority: 0,
  description: "Une nuée de petites étoiles qui attaque l'adversaire qui ne rate jamais.",
}

export const reflect = {
  name: "Protection",
  category: "Support",
  type: "Psy",
  power: 0,
  accuracy: 100,
  is_offensive: false,
  second_effect: ["Physique_reduction", "never_miss"],
  chances: 100,
  pp: 20,
  priority: 0,
  description: "Crée un champ de force qui réduit les dégâts des attaques physiques subies par le lanceur et ses alliés pendant 5 tours.",
}

export const mud_slap = {
  name: "Coup de Boue",
  category: "Spéciale",
  type: "Sol",
  power: 20,
  accuracy: 100,
  is_offensive: true,
  second_effect: ["opponent_accuracy_down"],
  chances: 100,
  pp: 10,
  priority: 0,
  description: "Un coup de boue qui réduit la précision de l'adversaire à coup sûr.",
}

export const psychic = {
  name: "Psyko",
  category: "Spéciale",
  type: "Psy",
  power: 90,
  accuracy: 100,
  is_offensive: true,
  second_effect: ["spdef_down_1"],
  chances: 10,
  pp: 10,
  priority: 0,
  description: "Une attaque psychique puissante qui peut réduire la défense spéciale de l'adversaire.",
}

export const giga_drain = {
  name: "Giga-Sangsue",
  category: "Spéciale",
  type: "Plante",
  power: 75,
  accuracy: 100,
  is_offensive: true,   
  second_effect: ["life_steal_50"],
  chances: 100,
  pp: 10,
  priority: 0,
  description: "Une attaque qui draine la vie de l'adversaire et rend la moitié des dégâts infligés au lanceur.",
}

export const zenith = {
  name: "Zenith",
  category: "Support",
  type: "Feu",
  power: 0,
  accuracy: 100,
  is_offensive: false,
  second_effect: ["climate_set_sun"],
  chances: 100,
  pp: 5,
  priority: 0,
  description: "Crée un climat ensoleillé qui augmente la puissance des attaques de type feu et réduit la puissance des attaques de type eau pendant 5 tours.",
}

export const synthesis = {
  name: "Synthèse",
  category: "Support",
  type: "Plante",
  power: 50,
  accuracy: 100,
  is_offensive: false,
  second_effect: ["heal", "better_with_sun", "worse_with_bad_climate"],
  chances: 100,
  pp: 5,
  priority: 0,
  description: "Le lanceur se soigne. L'efficacité de cette attaque dépend du climat : meilleure sous le soleil, moins efficace sous la pluie ou la grêle.",
}

export const solar_beam = {
  name: "Lance-Soleil",
  category: "Spéciale",
  type: "Plante",
  power: 120,
  accuracy: 100,
  is_offensive: true,
  second_effect: ["charging", "instant_charge_with_sun"],
  chances: 100,
  pp: 10,
  priority: 0,
  description: "Une puissante attaque de type plante qui nécessite un tour de charge, mais peut être instantanée sous le soleil.",
}

export const wing_attack = {
  name: "Crue-Aile",
  category: "Physique",
  type: "Vol",
  power: 60,
  accuracy: 100,
  is_offensive: true,
  second_effect: [],
  chances: 0,
  pp: 35,
  priority: 0,
  description: "Une attaque rapide avec les ailes qui peut frapper l'adversaire.",
}

export const fire_spin = {
  name: "Danse Flammes",
  category: "Spéciale",
  type: "Feu",
  power: 35,
  accuracy: 85,
  is_offensive: true,
  second_effect: ["trap", "dot"],
  chances: 100,
  pp: 15,
  priority: 0,
  description: "Enveloppe l'adversaire dans un tourbillon de flammes qui le piège et lui inflige des dégâts sur plusieurs tours.",
}

export const slash = {
  name: "Tranche",
  category: "Physique",
  type: "Normal",
  power: 70,
  accuracy: 100,
  is_offensive: true,
  second_effect: ["high_critical"],
  chances: 100,
  pp: 20,
  priority: 0,
  description: "Une attaque tranchante qui a une chance élevée de porter un coup critique.",
}

export const flamethrower = {
  name: "Lance-Flammes",
  category: "Spéciale",
  type: "Feu",
  power: 90,
  accuracy: 100,
  is_offensive: true,
  second_effect: ["burn"],
  chances: 10,
  pp: 15,
  priority: 0,
  description: "Un jet de flammes qui peut brûler l'adversaire.",
}

export const surf = {
  name: "Surf",
  category: "Spéciale",
  type: "Eau",
  power: 90,
  accuracy: 100,
  is_offensive: true,
  second_effect: [],
  chances: 0,
  pp: 15,
  priority: 0,
  description: "Une puissante vague qui s'écrase sur le terrain.",
}

export const rain_dance = {
  name: "Danse Pluie",
  category: "Support",
  type: "Eau",
  power: 0,
  accuracy: 100,
  is_offensive: false,
  second_effect: ["climate_set_rain"],
  chances: 100,
  pp: 5,
  priority: 0,
  description: "Crée un climat pluvieux qui augmente la puissance des attaques de type eau et réduit la puissance des attaques de type feu pendant 5 tours.",
}

export const blizzard = {
  name: "Blizzard",
  category: "Spéciale",
  type: "Glace",
  power: 110,
  accuracy: 70,
  is_offensive: true,
  second_effect: ["freeze", "never_miss_under_hail"],
  chances: 10,
  pp: 5,
  priority: 0,
  description: "Une attaque de type glace qui peut geler l'adversaire et ne rate jamais sous la grêle.",
}

export const whirlpool = {
  name: "Siphon",
  category: "Spéciale",
  type: "Eau",
  power: 35,
  accuracy: 85,
  is_offensive: true,
  second_effect: ["trap", "dot"],
  chances: 100,
  pp: 15,
  priority: 0,
  description: "Enveloppe l'adversaire dans un tourbillon d'eau qui le piège et lui inflige des dégâts sur plusieurs tours.",
}

export const dynamic_punch = {
  name: "Dynamopoing",
  category: "Physique",
  type: "Comabt",
  power: 100,
  accuracy: 50,
  is_offensive: true,
  second_effect: ["confusion"],
  chances: 100,
  pp: 5,
  priority: 0,
  description: "Un coup de poing puissant qui a une chance de rendre l'adversaire confus.",
}

export const fire_blast = {
  name: "Déflagration",
  category: "Spéciale",
  type: "Feu",
  power: 110,
  accuracy: 85,
  is_offensive: true,
  second_effect: ["burn"],
  chances: 10,
  pp: 5,
  priority: 0,
  description: "Une puissante explosion de flammes qui peut rarement brûler l'adversaire.",
}

export const hyper_beam = {
  name: "Ultralaser",
  category: "Spéciale",
  type: "Normal",
  power: 150,
  accuracy: 90,
  is_offensive: true,
  second_effect: ["cooldown_self"],
  chances: 100,
  pp: 5,
  priority: 0,
  description: "Une attaque dévastatrice qui nécessite un tour de recharge après utilisation.",
}

export const earthquake = {
  name: "Séisme",
  category: "Physique",
  type: "Sol",
  power: 100,
  accuracy: 100,
  is_offensive: true,
  second_effect: ["double_against_dig"],
  chances: 100,
  pp: 10,
  priority: 0,
  description: "Un tremblement de terre puissant qui inflige des dégâts à tous les Pokémon sur le terrain.",
}

export const rollout = {
  name: "Roulade",
  category: "Physique",
  type: "Roche",
  power: 30,
  accuracy: 90,
  is_offensive: true,
  second_effect: ["become_stronger"],
  chances: 100,
  pp: 20,
  priority: 0,
  description: "Une attaque roulante qui devient plus puissante à chaque coup consécutif.",
}

export const hydro_pump = {
  name: "Hydrocanon",
  category: "Spéciale",
  type: "Eau",
  power: 110,
  accuracy: 80,
  is_offensive: true,
  second_effect: [],
  chances: 0,
  pp: 5,
  priority: 0,
  description: "Un puissant jet d'eau qui peut infliger de lourds dégâts à l'adversaire.",
}

export const ice_beam = {
  name: "Laser Glace",
  category: "Spéciale",
  type: "Glace",
  power: 90,
  accuracy: 100,
  is_offensive: true,
  second_effect: ["freeze"],
  chances: 10,
  pp: 10,
  priority: 0,
  description: "Un puissant rayon de glace qui peut geler l'adversaire.",
}

export const extreme_speed = {
  name: "Vitesse Extrême",
  category: "Physique",
  type: "Normal",
  power: 80,
  accuracy: 100,
  is_offensive: true,
  second_effect: [],
  chances: 0,
  pp: 5,
  priority: 3,
  description: "Une attaque ultra-rapide qui permet d'attaquer en premier, quelle que soit la vitesse de l'adversaire.",
}

export const thunder_wave = {
  name: "Cage Éclair",
  category: "Support",
  type: "Electrick",
  power: 0,
  accuracy: 90,
  is_offensive: false,
  second_effect: ["paralyze"],
  chances: 100,
  pp: 20,
  priority: 0,
  description: "Une onde électrique qui paralyse l'adversaire, le rendant plus lent et incapable d'attaquer parfois.",
}

export const double_edge = {
  name: "Damoclès",
  category: "Physique",
  type: "Normal",
  power: 120,
  accuracy: 100,
  is_offensive: true,
  second_effect: ["recoil"],
  chances: 100,
  pp: 15,
  priority: 0,
  description: "Une attaque qui inflige des dégâts à l'adversaire, mais qui se retourne contre l'utilisateur.",
}

export const hidden_power_flying = {
  name: "Puissance Cachée (Vol)",
  category: "Spéciale",
  type: "Vol",
  power: 60,
  accuracy: 100,
  is_offensive: true,
  second_effect: [],
  chances: 0,
  pp: 15,
  priority: 0,
  description: "Une attaque de type vol qui utilise la puissance cachée du lanceur. Sa puissance et son type peuvent varier.",
}

export const sleep_talk = {
  name: "Blabla Dodo",
  category: "Support",
  type: "Normal",
  power: 0,
  accuracy: 100,
  is_offensive: false,
  second_effect: ["need_self_sleep", "never_miss"],
  chances: 100,
  pp: 10,
  priority: 0,
  description: "Permet au lanceur d'utiliser une attaque aléatoire (sauf Blabla Dodo). Le lanceur doit être endormi.",
}
