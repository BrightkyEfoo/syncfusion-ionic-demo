import { Random, createRandom, createWeightedPicker } from './seeded-random';
import { Canal, Produit, Region, Statut, Transaction, Trimestre } from './transaction.model';

const MONTANT_MIN = 500;
const MONTANT_MAX = 2_000_000;

// Poids relatifs : activité en hausse chaque année, pic en fin d'année.
const pickAnnee = createWeightedPicker([
  [2023, 28],
  [2024, 33],
  [2025, 39],
]);
const pickMois = createWeightedPicker([
  [1, 7],
  [2, 7],
  [3, 8],
  [4, 8],
  [5, 8],
  [6, 8],
  [7, 8],
  [8, 7],
  [9, 9],
  [10, 8],
  [11, 9],
  [12, 13],
]);
const pickRegion = createWeightedPicker<Region>([
  ['Littoral', 32],
  ['Centre', 28],
  ['Ouest', 15],
  ['Nord', 11],
  ['Sud', 8],
  ['Est', 6],
]);
const pickProduit = createWeightedPicker<Produit>([
  ['Mobile Money', 48],
  ['Carte', 24],
  ['Virement', 18],
  ['Prélèvement', 10],
]);
const pickCanal = createWeightedPicker<Canal>([
  ['Mobile', 55],
  ['Agence', 25],
  ['Web', 20],
]);
const pickStatut = createWeightedPicker<Statut>([
  ['Validée', 90],
  ['En attente', 6],
  ['Rejetée', 4],
]);

/** Génère des transactions fictives, triées par date, identiques pour une même seed. */
export function generateTransactions(count: number, seed: number): Transaction[] {
  const random = createRandom(seed);
  const times = Float64Array.from({ length: count }, () => randomDate(random).getTime()).sort();

  return Array.from(times, (time, index) => {
    const date = new Date(time);
    const mois = date.getMonth() + 1;
    return {
      id: index + 1,
      date,
      annee: date.getFullYear(),
      trimestre: `T${Math.ceil(mois / 3)}` as Trimestre,
      mois,
      region: pickRegion(random),
      produit: pickProduit(random),
      canal: pickCanal(random),
      montant: randomMontant(random),
      statut: pickStatut(random),
    };
  });
}

function randomDate(random: Random): Date {
  const annee = pickAnnee(random);
  const mois = pickMois(random);
  const joursDansLeMois = new Date(annee, mois, 0).getDate();
  return new Date(annee, mois - 1, 1 + Math.floor(random() * joursDansLeMois));
}

/** Échelle logarithmique : beaucoup de petits montants, quelques gros, arrondis à 5 FCFA. */
function randomMontant(random: Random): number {
  const brut = MONTANT_MIN * (MONTANT_MAX / MONTANT_MIN) ** (random() ** 1.5);
  return Math.round(brut / 5) * 5;
}
