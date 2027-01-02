import type { Lang } from './lang'

/** Text after each price, for example { en: 'per year', fr: 'par an' }. Empty until decided. */
export const PRICE_PERIOD: Record<Lang, string> = { en: '', fr: '' }

type Lines = { restaurant: string[]; shop: string[] }
/** Rupees per month for each user beyond the ones a plan includes. */
export const EXTRA_USER = 200

/** users: how many are included. */
export type Plan = { name: string; price: number; users: number; lines: Record<Lang, Lines> }

/** The only place for prices. The cost question in content.ts reads them from here. */
export const PLANS: Plan[] = [
  {
    name: 'Starter',
    price: 30000,
    users: 3,
    lines: {
      en: {
        restaurant: [
          'Android till, zones, tables and menu',
          'Orders taken at the table',
          'Cash, card and Juice',
          'Prints receipts, opens the cash drawer',
          'Customer list and sales report',
        ],
        shop: [
          'Android till, by piece or by kilo',
          'Barcode scanning',
          'Cash and card',
          'Receipts with VAT, opens the cash drawer',
          'Product import and sales report',
        ],
      },
      fr: {
        restaurant: [
          'Caisse Android, zones, tables et menu',
          'Commandes prises à table',
          'Espèces, carte et Juice',
          'Imprime les reçus, ouvre le tiroir',
          'Liste des clients et rapport des ventes',
        ],
        shop: [
          'Caisse Android, à la pièce ou au kilo',
          'Lecture des codes-barres',
          'Espèces et carte',
          'Reçus avec TVA, ouvre le tiroir',
          'Import des produits et rapport des ventes',
        ],
      },
    },
  },
  {
    name: 'Advanced',
    price: 50000,
    users: 7,
    lines: {
      en: {
        restaurant: [
          'Kitchen screen with late alarm, kitchen printing',
          'Split bills',
          'Recipes, stock, and what is missing',
          'Suppliers, purchases, invoices and expenses',
          'Your profit and loss',
        ],
        shop: ['Invoices and payments', 'Expenses and expense report', 'Buying and selling prices', 'Your profit and loss'],
      },
      fr: {
        restaurant: [
          'Écran cuisine avec alarme, impression en cuisine',
          'Addition partagée',
          'Recettes, stock et ce qui manque',
          'Fournisseurs, achats, factures et dépenses',
          'Votre compte de résultat',
        ],
        shop: ['Factures et paiements', 'Dépenses et rapport', 'Prix d’achat et de vente', 'Votre compte de résultat'],
      },
    },
  },
  {
    name: 'Pro',
    price: 70000,
    users: 5,
    lines: {
      en: {
        restaurant: [
          'Staff files, leave and attendance',
          'QR cards to clock in',
          'Payslips, salaries and MRA return export',
          'Journal, ledger and cashbook',
          'Assets and depreciation',
        ],
        shop: ['Staff files, leave and attendance', 'Payslips and salaries', 'MRA return export'],
      },
      fr: {
        restaurant: [
          'Dossiers, congés et présences',
          'Cartes QR pour pointer',
          'Fiches de paie, salaires et export MRA',
          'Journal, grand livre et caisse',
          'Biens et amortissements',
        ],
        shop: ['Dossiers, congés et présences', 'Fiches de paie et salaires', 'Export pour la MRA'],
      },
    },
  },
]
