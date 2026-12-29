import type { Lang } from './lang'

/** Text after each price, for example { en: 'per year', fr: 'par an' }. Empty until decided. */
export const PRICE_PERIOD: Record<Lang, string> = { en: '', fr: '' }

type Lines = { restaurant: string[]; shop: string[] }
export type Plan = {
  id: 'starter' | 'advanced' | 'pro'
  name: string
  price: number
  copy: Record<Lang, { pitch: string; before?: string; lines: Lines; soon?: { title: string; text: string } }>
}

export const PLANS: Plan[] = [
  {
    id: 'starter',
    name: 'Starter',
    price: 30000,
    copy: {
      en: {
        pitch: 'Take sales and print receipts.',
        lines: {
          restaurant: ['Android till', 'Zones, tables and menu', 'Table orders', 'Cash, card and Juice', 'Receipt printer and cash drawer', 'Customer list', 'Sales report'],
          shop: ['Android till', 'Products by piece or by kilo', 'Barcode scanning', 'Cash and card', 'Receipts with VAT, and cash drawer', 'Product import', 'Sales report'],
        },
      },
      fr: {
        pitch: 'Vendez et imprimez vos reçus.',
        lines: {
          restaurant: ['Caisse Android', 'Zones, tables et menu', 'Commandes à table', 'Espèces, carte et Juice', 'Imprimante et tiroir-caisse', 'Liste des clients', 'Rapport des ventes'],
          shop: ['Caisse Android', 'Produits à la pièce ou au kilo', 'Lecture des codes-barres', 'Espèces et carte', 'Reçus avec TVA et tiroir-caisse', 'Import des produits', 'Rapport des ventes'],
        },
      },
    },
  },
  {
    id: 'advanced',
    name: 'Advanced',
    price: 50000,
    copy: {
      en: {
        pitch: 'Control what comes in and goes out.',
        before: 'Everything in Starter, plus',
        lines: {
          restaurant: ['Kitchen tablet with late alarm', 'Kitchen printer', 'Split bills', 'Recipes and stock levels', 'Stock checked against sales', 'Suppliers and purchases', 'Invoices and expenses', 'Profit and loss'],
          shop: ['Invoices and payments', 'Expenses and expense report', 'Buying and selling prices', 'Profit and loss'],
        },
      },
      fr: {
        pitch: 'Contrôlez ce qui entre et ce qui sort.',
        before: 'Tout Starter, plus',
        lines: {
          restaurant: ['Tablette cuisine avec alarme', 'Imprimante cuisine', 'Addition partagée', 'Recettes et niveaux de stock', 'Stock comparé aux ventes', 'Fournisseurs et achats', 'Factures et dépenses', 'Compte de résultat'],
          shop: ['Factures et paiements', 'Dépenses et rapport', 'Prix d’achat et de vente', 'Compte de résultat'],
        },
      },
    },
  },
  {
    id: 'pro',
    name: 'Pro',
    price: 70000,
    copy: {
      en: {
        pitch: 'Run the team and the books too.',
        before: 'Everything in Advanced, plus',
        lines: {
          restaurant: ['Employee files', 'QR cards to clock in', 'Leave and attendance', 'Payslips and salary run', 'MRA return export', 'Journal, ledger and cashbook', 'Assets and depreciation'],
          shop: ['Employee files', 'Leave and attendance', 'Payslips and salary run', 'MRA return export'],
        },
        soon: { title: 'AI Analytics', text: 'A forecast of your week, your next best sellers and what is about to run out.' },
      },
      fr: {
        pitch: 'Gérez aussi l’équipe et les comptes.',
        before: 'Tout Advanced, plus',
        lines: {
          restaurant: ['Dossiers des employés', 'Cartes QR pour pointer', 'Congés et présences', 'Fiches de paie et salaires', 'Export pour la MRA', 'Journal, grand livre et caisse', 'Biens et amortissements'],
          shop: ['Dossiers des employés', 'Congés et présences', 'Fiches de paie et salaires', 'Export pour la MRA'],
        },
        soon: { title: 'AI Analytics', text: 'Une prévision de votre semaine, vos prochaines meilleures ventes et ce qui va manquer.' },
      },
    },
  },
]
