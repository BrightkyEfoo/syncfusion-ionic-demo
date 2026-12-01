export const REGIONS = ['Centre', 'Littoral', 'Ouest', 'Nord', 'Sud', 'Est'] as const;
export const PRODUITS = ['Carte', 'Virement', 'Mobile Money', 'Prélèvement'] as const;
export const CANAUX = ['Agence', 'Web', 'Mobile'] as const;
export const STATUTS = ['Validée', 'En attente', 'Rejetée'] as const;

export type Region = (typeof REGIONS)[number];
export type Produit = (typeof PRODUITS)[number];
export type Canal = (typeof CANAUX)[number];
export type Statut = (typeof STATUTS)[number];
export type Trimestre = 'T1' | 'T2' | 'T3' | 'T4';

export interface Transaction {
  id: number;
  date: Date;
  annee: number;
  trimestre: Trimestre;
  /** De 1 (janvier) à 12 (décembre). */
  mois: number;
  region: Region;
  produit: Produit;
  canal: Canal;
  /** En FCFA, sans décimale. */
  montant: number;
  statut: Statut;
}
