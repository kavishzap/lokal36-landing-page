/**
 * Every word on the page, in English and French. Change both together.
 *
 * { r, s } pairs: r shows for a restaurant, s shows for a shop.
 * Some lines allow <br class="nom"> (a line break on computers only).
 * {starter}, {advanced} and {pro} become the prices from plans.ts, {starterUsers} the users included, {extra} the price of one more.
 */
export const en = {
  title: 'Lokal360 | Till and back office for restaurants and shops in Mauritius',
  other: { label: 'Français', short: 'FR' },

  hero: {
    pick: 'I run a',
    restaurant: 'Restaurant',
    shop: 'Shop',
    title: { r: 'One order. The whole restaurant knows.', s: 'One sale. <br class="nom">The whole <br class="nom">shop knows.' },
    text: {
      r: 'A till that also looks after your kitchen, your stock and your accounts.',
      s: 'A till that also looks after your receipts, your VAT and your accounts.',
    },
    textPhone: { r: 'A till that also does kitchen, stock and accounts.', s: 'A till that also does receipts, VAT and accounts.' },
    hint: { r: 'Tap a dish.<br>It prints here.', s: 'Tap a product.<br>It prints here.' },
    sample: 'Sample prices',
    soundOn: 'Turn sound on',
    soundOff: 'Turn sound off',
  },

  /** The three-part ticket that travels down the page. */
  ticket: {
    place: { r: 'Table 7', s: 'Counter 1' },
    copies: { guest: 'Guest copy', customer: 'Customer copy', kitchen: 'Kitchen copy', accounts: 'Accounts copy' },
    total: 'Total',
    guest: 'Guest',
    vat: 'VAT 15% included',
    sent: { r: 'Sent', s: 'Scanned' },
    paid: 'Paid',
    ready: 'Ready',
    filed: 'Filed',
    toMake: (n: number) => `${n} to make`,
    spoken: { r: 'Order', s: 'Sale' },
  },
  methods: { cash: 'Cash', card: 'Card', juice: 'Juice' },

  /** Names of the sample products. Dishes keep their Mauritian names in both languages. */
  items: {
    mine: 'Mine frite poulet',
    passion: 'Jus passion',
    curry: 'Curry crevettes',
    palmiste: 'Salade palmiste',
    patate: 'Gâteau patate',
    cafe: 'Café',
    bulb: 'LED bulb',
    plug: 'Extension lead',
    nails: 'Nails',
    brush: 'Paint brush',
    battery: 'Batteries, 4 pack',
  },
  perKg: '/ kg',
  add: 'Add',
  removeOne: 'Remove one',

  table: {
    title: { r: 'The waiter sends it from the table', s: 'Scan it, and it’s on the sale' },
    text: { r: 'Pick the table, tap the dishes, press send. No walking back to the till.', s: 'No barcode? Search for it by name.' },
    colours: 'White is for the guest, yellow for the kitchen, pink for your accounts. Follow them.',
    phone: 'Waiter’s phone',
    phoneText: 'Any Android phone or tablet.',
    scanner: 'Barcode scanner',
    scannerText: 'USB or Bluetooth.',
    room: 'Dining room',
    send: 'Send to the kitchen',
    sent: 'Sent to the kitchen',
    sendShort: 'Send',
    sentShort: 'Sent',
  },

  kitchen: {
    title: 'The kitchen has it already',
    text: 'The yellow copy stays here. The same order is on the kitchen tablet, and an alarm sounds if it waits too long.',
    preparing: 'Preparing',
    late: 'Late. The alarm is sounding.',
    whatIfLate: 'What if it’s late?',
    bell: 'Ring the bell: order ready',
    tablet: 'Kitchen tablet',
    tabletText: 'Tap the bell when the food is ready.',
    empty: 'No dishes yet',
  },
  weigh: {
    title: 'Selling by the kilo',
    text: 'Set a price per kilo, then type the weight in grams. The till works out the price.',
    note: 'The weight is typed in, not read from a scale.',
    perKg: 'per kg',
    clear: 'Clear',
    till: 'Till',
    tillText: 'An Android tablet or phone.',
  },

  bill: {
    title: { r: 'Cash, card or Juice', s: 'Paid, printed, drawer open' },
    text: {
      r: 'The guest keeps the white copy. Pink goes on to your accounts.',
      s: 'The receipt has your logo and the VAT. Pink goes on to your accounts.',
    },
    splitLabel: 'Split the bill',
    one: 'One bill',
    two: 'Split in two',
    firstGuest: 'guest 1 of 2',
    drawer: 'The cash drawer opens by itself on a cash sale.',
    methodLabel: 'How is it paid?',
    terminal: 'Keep your bank’s card machine. Lokal360 writes the payment down; it does not take the money.',
    yourBank: 'Your bank',
    toPay: 'To pay',
    recorded: (method: string) => `${method} recorded`,
  },

  stock: {
    title: 'See what went missing',
    text: 'Lokal360 knows what each dish uses. It compares that with what left your storeroom.',
    boxes: { mine: 'Noodles', curry: 'Prawns', palmiste: 'Palm heart', patate: 'Sweet potato', passion: 'Passion fruit', cafe: 'Coffee' },
    choose: 'Choose a box',
    takeOne: 'Take one out',
    takeOneFrom: (box: string) => `Take one out of the box: ${box}`,
    putBack: 'Put it back in the box',
    /** The words under the three big numbers. */
    left: (_n: number) => 'left the box',
    sold: (_n: number) => 'sold',
    lost: (_n: number) => 'missing',
    none: 'None missing',
    missing: (n: number) => `${n} missing`,
    caption: (n: number) =>
      n < 1 ? 'No noodles are missing' : n === 1 ? 'One portion of noodles is missing' : `${n} portions of noodles are missing`,
  },

  books: {
    title: 'How much did I make today?',
    lead: 'It’s already here.',
    text: {
      r: 'Every order counts in your sales and your profit. Nobody types it in again at night.',
      s: 'Every sale counts in your sales and your profit. Nobody types it in again at night.',
    },
    today: 'Sales today',
    profitWeek: 'Profit this week',
    week: 'This week',
    sales: 'Sales',
    purchases: 'Purchases',
    expenses: 'Expenses',
    profit: 'Your profit',
    days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
    office: 'Back office',
    officeText: 'Opens on any computer. Staff see only their own page. Example figures.',
  },

  plans: {
    title: 'How much do you need?',
    text: 'Start small and add more later. Tap a plan, or pull the blue handle.',
    before: (name: string) => `Everything in ${name}, plus`,
    soon: 'AI Analytics, coming soon',
    demo: (name: string) => `See a demo with ${name}`,
    handle: 'Counter length',
    hardware: 'Hardware is not included in the plan price. Every device needs internet.',
    users: (n: number) => `${n} users included`,
    invoice: 'Invoice',
    expenses: 'Expenses',
    payslip: 'Payslip',
  },

  /** Under the plans: n people, on a plan that includes some of them. */
  people: {
    title: 'How many people will use it?',
    less: 'One person fewer',
    more: 'One person more',
    say: (n: number, plan: string, included: number, price: number) => {
      const who = `${n === 1 ? '1 person' : `${n} people`} on ${plan}`
      const extra = n - included
      if (extra > 0)
        return `${who}: ${included} included, ${extra} extra. <b>Rs\u00a0${(extra * price).toLocaleString('en-US')} more per month</b>, at Rs\u00a0${price} each.`
      return `${who}: <b>all included</b>. ${extra < 0 ? `${-extra} more can join at no extra cost.` : `Each extra person is Rs\u00a0${price} per month.`}`
    },
  },

  /** Equipment on offer. Models and prices will be added when they are known. */
  gear: {
    title: 'Need the equipment too?',
    text: 'We offer it. Tap what you need and we’ll put it in your message.',
    items: {
      screens: { name: 'Screens', text: 'For the till and the kitchen.' },
      printers: { name: 'Thermal printers', text: 'Receipts and kitchen tickets. Bluetooth, USB or network.' },
      scanners: { name: 'Barcode scanners', text: 'USB or Bluetooth. Scan it, and it’s on the sale.' },
      drawers: { name: 'Cash drawers', text: 'Plugs into the printer. Opens by itself on a cash sale.' },
      other: { name: 'Other equipment', text: 'Any other device your system needs. Tell us what you have already.' },
    },
    choose: 'I need this',
    chosen: 'On your list',
    ask: (n: number) => (n === 0 ? 'Ask us about hardware' : n === 1 ? 'Ask about this item' : `Ask about these ${n} items`),
    soon: 'Models and prices will be listed here soon. Hardware is not included in the plan price.',
  },

  questions: {
    title: 'Before you ask',
    items: [
      {
        q: 'Is it only for restaurants?',
        a: 'No. There is a version for restaurants and a version for shops, cold storage and mini markets. We set you up with the one that fits your trade.',
      },
      {
        q: 'What equipment do I need?',
        a: 'An Android tablet or phone for the till, and any computer with a browser for the back office. A receipt printer, cash drawer and barcode scanner are optional. We offer all of these, and they are not included in the plan price.',
      },
      { q: 'Does it need internet?', a: 'Yes. Sales, orders and accounts are shared live between your devices, so each one needs a connection.' },
      {
        q: 'Can my staff see my accounts?',
        a: 'No. In the back office, staff only see their own page, with their payslips and leave. Owners see everything.',
      },
      { q: 'Which languages does it have?', a: 'Each person can switch the back office between English, French and Kreol.' },
      {
        q: 'Are the payslips right for Mauritius?',
        a: 'CSG, NSF, PAYE and PRGF are worked out from rates you control, with an export for your MRA return. Payroll is in the Pro plan.',
      },
      {
        q: 'How do staff clock in?',
        a: 'Print a QR card for each employee. They show it to the till, and their hours go to attendance. This is in the Pro plan for restaurants.',
        only: 'restaurant',
      },
      {
        q: 'How many people can use it?',
        a: 'Starter includes {starterUsers} users, Advanced {advancedUsers} and Pro {proUsers}. Each extra user is {extra} per month.',
      },
      { q: 'What does it cost?', a: 'Plans start at {starter} for Starter. Advanced is {advanced} and Pro is {pro}.' },
    ] as { q: string; a: string; only?: 'restaurant' | 'shop' }[],
  },

  demo: {
    title: { r: 'See it with your own menu', s: 'See it with your own products' },
    text: 'Send us a message. We’ll show you, and you ask anything you like.',
    name: 'Your name',
    yourPhone: 'Your phone',
    phone: 'Phone',
    type: 'I run a',
    types: { restaurant: 'Restaurant', shop: 'Shop', cold: 'Cold storage', market: 'Mini market' },
    need: 'Help me first with',
    needs: ['Orders and sales', 'Stock', 'Accounts', 'Payroll'],
    plan: 'Plan',
    users: 'Users',
    hardware: 'Hardware',
    changePlan: 'Change the plan',
    missingName: 'Write your name here.',
    missingPhone: 'Write your phone number here.',
    shortPhone: 'This number looks too short.',
    go: 'Continue',
    goWhatsapp: 'Continue on WhatsApp',
    goEmail: 'Continue by email',
    hintWhatsapp: 'WhatsApp opens with the message written. You press send.',
    hintEmail: 'Your email opens with the message written. You press send.',
    closed: 'We can’t take messages here yet. Please come back soon.',
    message: 'Please call me about Lokal360.',
    callMe: 'Please call me',
    sent: 'Your message is open in another window. Press send there.',
    again: 'Change my details',
  },

  chat: {
    whatsapp: 'WhatsApp us',
    whatsappShort: 'WhatsApp',
    email: 'Email us',
    emailShort: 'Email',
    title: 'Write to Lokal360',
    close: 'Close',
    about: 'What is it about?',
    openWhatsapp: 'Open WhatsApp',
    openEmail: 'Open email',
    note: 'Your message is ready. You only press send.',
    demo: 'See a demo',
    demoText: {
      r: 'Hello, I run a restaurant. I would like to see how Lokal360 works.',
      s: 'Hello, I run a shop. I would like to see how Lokal360 works.',
    },
    price: 'Ask about price',
    priceText: {
      r: 'Hello, I run a restaurant. I am interested in the {plan} plan. What would it cost me in total?',
      s: 'Hello, I run a shop. I am interested in the {plan} plan. What would it cost me in total?',
    },
    which: 'Help me choose',
    whichText: { r: 'Hello, I run a restaurant. Which plan is right for me?', s: 'Hello, I run a shop. Which plan is right for me?' },
  },

  footer: {
    text: 'Till and back office for restaurants and shops, Mauritius',
    back: 'Back to the top',
    more: 'More about Lokal360',
    about: 'About us',
    privacy: 'Privacy policy',
    terms: 'Terms and conditions',
  },

  /** The strip at the bottom of the screen. */
  rail: {
    play: 'Play',
    stop: 'Stop',
    playLabel: 'Play the tour',
    stopLabel: 'Stop the tour',
    invite: { r: 'Play: watch one order go through', s: 'Play: watch one sale go through' },
    prices: 'Prices',
    kitchen: 'Kitchen',
    late: 'Late!',
    /** Label and value of the stock ticket. */
    left: (name: string, n: number) => [`${name} left`, `${n}`],
    short: { mine: 'Noodles', curry: 'Prawns', palmiste: 'Palm heart', patate: 'Potatoes', passion: 'Fruit', cafe: 'Coffee' },
    bill: 'This bill',
    onSale: 'On this sale',
    items: (n: number) => `${n} ${n === 1 ? 'item' : 'items'}`,
    vat: 'VAT inside',
    sale: 'This sale',
    today: 'Sales today',
  },

  /** What the pink tab on the ticket says at each stop. */
  pull: {
    restaurant: {
      hero: 'Send the order',
      table: 'On to the kitchen',
      kitchen: 'On to the bill',
      bill: 'On to the stock',
      stock: 'On to the accounts',
      books: 'See the plans',
    },
    shop: {
      hero: 'Follow the sale',
      table: 'On to weighing',
      kitchen: 'On to payment',
      bill: 'On to the accounts',
      stock: '',
      books: 'See the plans',
    },
  },
  /** One line for each stop, shown beside the play button. */
  say: {
    restaurant: {
      hero: 'Tap a dish and watch these change',
      table: 'The waiter sends it from the table',
      kitchen: 'The kitchen has it already',
      bill: 'Paid, and written down',
      books: 'Already in today’s sales',
    },
    shop: {
      hero: 'Tap a product and watch these change',
      table: 'Scanned, and on the sale',
      kitchen: 'Type the grams, get the price',
      bill: 'Paid, with the VAT worked out',
      books: 'Already in today’s sales',
    },
    plans: 'Start small, add more later',
    gear: 'Equipment, if you need it',
    questions: 'Tap a question to read the answer',
    demo: 'Ask us anything',
  },
}

export type Copy = typeof en

export const fr: Copy = {
  title: 'Lokal360 | Caisse et back-office pour restaurants et boutiques à Maurice',
  other: { label: 'English', short: 'EN' },

  hero: {
    pick: 'Je gère',
    restaurant: 'Restaurant',
    shop: 'Boutique',
    title: { r: 'Une commande. Tout le restaurant suit.', s: 'Une vente. <br class="nom">Toute la <br class="nom">boutique suit.' },
    text: {
      r: 'Une caisse qui s’occupe aussi de la cuisine, du stock et des comptes.',
      s: 'Une caisse qui s’occupe aussi des reçus, de la TVA et des comptes.',
    },
    textPhone: { r: 'Caisse, cuisine, stock et comptes : tout se suit.', s: 'Caisse, reçus, TVA et comptes : tout se suit.' },
    hint: { r: 'Touchez un plat.<br>Il s’imprime ici.', s: 'Touchez un produit.<br>Il s’imprime ici.' },
    sample: 'Prix d’exemple',
    soundOn: 'Activer le son',
    soundOff: 'Couper le son',
  },

  ticket: {
    place: { r: 'Table 7', s: 'Caisse 1' },
    copies: { guest: 'Copie client', customer: 'Copie client', kitchen: 'Copie cuisine', accounts: 'Copie comptes' },
    total: 'Total',
    guest: 'Client',
    vat: 'TVA 15 % incluse',
    sent: { r: 'Envoyé', s: 'Scanné' },
    paid: 'Payé',
    ready: 'Prêt',
    filed: 'Classé',
    toMake: (n: number) => `${n} à faire`,
    spoken: { r: 'Commande', s: 'Vente' },
  },
  methods: { cash: 'Espèces', card: 'Carte', juice: 'Juice' },

  items: {
    mine: 'Mine frite poulet',
    passion: 'Jus passion',
    curry: 'Curry crevettes',
    palmiste: 'Salade palmiste',
    patate: 'Gâteau patate',
    cafe: 'Café',
    bulb: 'Ampoule LED',
    plug: 'Rallonge',
    nails: 'Clous',
    brush: 'Pinceau',
    battery: 'Piles, lot de 4',
  },
  perKg: '/ kg',
  add: 'Ajouter',
  removeOne: 'Retirer un',

  table: {
    title: { r: 'Le serveur l’envoie depuis la table', s: 'Scannez, c’est sur la vente' },
    text: {
      r: 'Choisissez la table, touchez les plats, envoyez. Pas d’aller-retour à la caisse.',
      s: 'Pas de code-barres ? Cherchez par nom.',
    },
    colours: 'Blanc pour le client, jaune pour la cuisine, rose pour vos comptes. Suivez-les.',
    phone: 'Téléphone du serveur',
    phoneText: 'Tout téléphone ou tablette Android.',
    scanner: 'Lecteur de codes-barres',
    scannerText: 'USB ou Bluetooth.',
    room: 'Salle',
    send: 'Envoyer en cuisine',
    sent: 'Envoyé en cuisine',
    sendShort: 'Envoyer',
    sentShort: 'Envoyé',
  },

  kitchen: {
    title: 'La cuisine l’a déjà',
    text: 'La copie jaune reste ici. La même commande est sur la tablette de la cuisine, et une alarme sonne si elle attend trop.',
    preparing: 'En préparation',
    late: 'En retard. L’alarme sonne.',
    whatIfLate: 'Et en cas de retard ?',
    bell: 'Sonner : commande prête',
    tablet: 'Tablette cuisine',
    tabletText: 'Touchez la sonnette quand le plat est prêt.',
    empty: 'Aucun plat',
  },
  weigh: {
    title: 'Vendre au kilo',
    text: 'Fixez un prix au kilo, puis tapez le poids en grammes. La caisse calcule le prix.',
    note: 'Le poids est tapé à la main, pas lu sur une balance.',
    perKg: 'le kg',
    clear: 'Effacer',
    till: 'Caisse',
    tillText: 'Une tablette ou un téléphone Android.',
  },

  bill: {
    title: { r: 'Espèces, carte ou Juice', s: 'Payé, imprimé, tiroir ouvert' },
    text: {
      r: 'Le client garde la copie blanche. La rose part vers vos comptes.',
      s: 'Le reçu porte votre logo et la TVA. La copie rose part vers vos comptes.',
    },
    splitLabel: 'Partager l’addition',
    one: 'Une addition',
    two: 'Partager en deux',
    firstGuest: 'client 1 sur 2',
    drawer: 'Le tiroir-caisse s’ouvre tout seul pour une vente en espèces.',
    methodLabel: 'Comment est-ce payé ?',
    terminal: 'Gardez le terminal de votre banque. Lokal360 note le paiement ; il n’encaisse pas l’argent.',
    yourBank: 'Banque',
    toPay: 'À payer',
    recorded: (method: string) => `${method} : noté`,
  },

  stock: {
    title: 'Voyez ce qui manque',
    text: 'Lokal360 sait ce que chaque plat utilise. Il le compare avec ce qui est sorti de la réserve.',
    boxes: { mine: 'Nouilles', curry: 'Crevettes', palmiste: 'Palmiste', patate: 'Patate douce', passion: 'Passion', cafe: 'Café' },
    choose: 'Choisir un bac',
    takeOne: 'Sortir une portion',
    takeOneFrom: (box: string) => `Sortir une portion du bac : ${box}`,
    putBack: 'Remettre dans le bac',
    left: (n: number) => (n > 1 ? 'sorties' : 'sortie'),
    sold: (n: number) => (n > 1 ? 'vendues' : 'vendue'),
    lost: (n: number) => (n > 1 ? 'manquantes' : 'manquante'),
    none: 'Rien ne manque',
    missing: (n: number) => `Manque ${n}`,
    caption: (n: number) =>
      n < 1 ? 'Il ne manque pas de nouilles' : n === 1 ? 'Il manque une portion de nouilles' : `Il manque ${n} portions de nouilles`,
  },

  books: {
    title: 'Combien j’ai fait aujourd’hui ?',
    lead: 'C’est déjà ici.',
    text: {
      r: 'Chaque commande compte dans vos ventes et votre bénéfice. Personne ne la ressaisit le soir.',
      s: 'Chaque vente compte dans vos ventes et votre bénéfice. Personne ne la ressaisit le soir.',
    },
    today: 'Ventes du jour',
    profitWeek: 'Bénéfice, semaine',
    week: 'Cette semaine',
    sales: 'Ventes',
    purchases: 'Achats',
    expenses: 'Dépenses',
    profit: 'Votre bénéfice',
    days: ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven'],
    office: 'Back-office',
    officeText: 'S’ouvre sur tout ordinateur. Un employé voit seulement sa page. Chiffres d’exemple.',
  },

  plans: {
    title: 'De quoi avez-vous besoin ?',
    text: 'Commencez petit, ajoutez plus tard. Touchez une formule ou tirez la poignée bleue.',
    before: (name: string) => `Tout ${name}, plus`,
    soon: 'AI Analytics, bientôt',
    demo: (name: string) => `Voir une démo avec ${name}`,
    handle: 'Longueur du comptoir',
    hardware: 'Le matériel n’est pas compris dans le prix. Chaque appareil a besoin d’internet.',
    users: (n) => `${n} utilisateurs compris`,
    invoice: 'Facture',
    expenses: 'Dépenses',
    payslip: 'Paie',
  },

  people: {
    title: 'Combien de personnes l’utiliseront ?',
    less: 'Une personne de moins',
    more: 'Une personne de plus',
    say: (n, plan, included, price) => {
      const who = `${n === 1 ? '1 personne' : `${n} personnes`} avec ${plan}`
      const extra = n - included
      if (extra > 0)
        return `${who} : ${included} comprises, ${extra} en plus. <b>Rs\u00a0${(extra * price).toLocaleString('en-US')} de plus par mois</b>, à Rs\u00a0${price} chacune.`
      return `${who} : <b>${n === 1 ? 'comprise' : 'toutes comprises'}</b>. ${extra < 0 ? `Vous pouvez en ajouter ${-extra} sans frais.` : `Chaque personne en plus coûte Rs\u00a0${price} par mois.`}`
    },
  },

  gear: {
    title: 'Besoin du matériel aussi ?',
    text: 'Nous le proposons. Touchez ce qu’il vous faut, nous l’ajoutons à votre message.',
    items: {
      screens: { name: 'Écrans', text: 'Pour la caisse et la cuisine.' },
      printers: { name: 'Imprimantes thermiques', text: 'Reçus et bons de cuisine. Bluetooth, USB ou réseau.' },
      scanners: { name: 'Lecteurs de codes-barres', text: 'USB ou Bluetooth. Scannez, c’est sur la vente.' },
      drawers: { name: 'Tiroirs-caisses', text: 'Se branche sur l’imprimante. S’ouvre tout seul quand on paie en espèces.' },
      other: { name: 'Autre matériel', text: 'Tout autre appareil utile à votre système. Dites-nous ce que vous avez déjà.' },
    },
    choose: 'Il me le faut',
    chosen: 'Sur votre liste',
    ask: (n) => (n === 0 ? 'Demander pour le matériel' : n === 1 ? 'Demander pour cet article' : `Demander pour ces ${n} articles`),
    soon: 'Les modèles et les prix seront bientôt affichés ici. Le matériel n’est pas compris dans le prix de la formule.',
  },

  questions: {
    title: 'Vos questions',
    items: [
      {
        q: 'Est-ce réservé aux restaurants ?',
        a: 'Non. Il existe une version pour les restaurants et une version pour les boutiques, cold storages et supérettes. Nous installons celle qui convient à votre métier.',
      },
      {
        q: 'De quel matériel ai-je besoin ?',
        a: 'Une tablette ou un téléphone Android pour la caisse, et un ordinateur avec un navigateur pour le back-office. L’imprimante, le tiroir-caisse et le lecteur de codes-barres sont en option. Nous proposons tout cela, et ce n’est pas compris dans le prix de la formule.',
      },
      {
        q: 'Faut-il internet ?',
        a: 'Oui. Les ventes, les commandes et les comptes sont partagés en direct entre vos appareils. Chacun a besoin d’une connexion.',
      },
      {
        q: 'Mes employés voient-ils mes comptes ?',
        a: 'Non. Dans le back-office, un employé voit seulement sa page, avec ses fiches de paie et ses congés. Le propriétaire voit tout.',
      },
      { q: 'Dans quelles langues ?', a: 'Chaque personne peut passer le back-office en anglais, en français ou en kreol.' },
      {
        q: 'Les fiches de paie conviennent-elles à Maurice ?',
        a: 'CSG, NSF, PAYE et PRGF sont calculés avec des taux que vous contrôlez, avec un export pour votre déclaration MRA. La paie est dans la formule Pro.',
      },
      {
        q: 'Comment les employés pointent-ils ?',
        a: 'Imprimez une carte QR par employé. Il la montre à la caisse et ses heures vont dans les présences. C’est dans la formule Pro pour les restaurants.',
        only: 'restaurant',
      },
      {
        q: 'Combien de personnes peuvent l’utiliser ?',
        a: 'Starter comprend {starterUsers} utilisateurs, Advanced {advancedUsers} et Pro {proUsers}. Chaque utilisateur en plus coûte {extra} par mois.',
      },
      { q: 'Combien ça coûte ?', a: 'Les formules commencent à {starter} avec Starter. Advanced est à {advanced} et Pro à {pro}.' },
    ],
  },

  demo: {
    title: { r: 'Voyez-le avec votre menu', s: 'Voyez-le avec vos produits' },
    text: 'Envoyez-nous un message. Nous vous montrons, et vous posez toutes vos questions.',
    name: 'Votre nom',
    yourPhone: 'Votre téléphone',
    phone: 'Téléphone',
    type: 'Je gère',
    types: { restaurant: 'Restaurant', shop: 'Boutique', cold: 'Cold storage', market: 'Supérette' },
    need: 'Aidez-moi d’abord avec',
    needs: ['Commandes et ventes', 'Stock', 'Comptabilité', 'Paie'],
    plan: 'Formule',
    users: 'Utilisateurs',
    hardware: 'Matériel',
    changePlan: 'Changer de formule',
    missingName: 'Écrivez votre nom ici.',
    missingPhone: 'Écrivez votre numéro ici.',
    shortPhone: 'Ce numéro semble trop court.',
    go: 'Continuer',
    goWhatsapp: 'Continuer sur WhatsApp',
    goEmail: 'Continuer par e-mail',
    hintWhatsapp: 'WhatsApp s’ouvre avec le message déjà écrit. Il ne reste qu’à l’envoyer.',
    hintEmail: 'Votre e-mail s’ouvre avec le message déjà écrit. Il ne reste qu’à l’envoyer.',
    closed: 'Nous ne recevons pas encore de messages ici. Revenez bientôt.',
    message: 'Merci de me rappeler au sujet de Lokal360.',
    callMe: 'Merci de me rappeler',
    sent: 'Votre message est ouvert dans une autre fenêtre. Il ne reste qu’à l’envoyer.',
    again: 'Modifier mes informations',
  },

  chat: {
    whatsapp: 'Écrire sur WhatsApp',
    whatsappShort: 'WhatsApp',
    email: 'Écrire un e-mail',
    emailShort: 'E-mail',
    title: 'Écrire à Lokal360',
    close: 'Fermer',
    about: 'C’est à quel sujet ?',
    openWhatsapp: 'Ouvrir WhatsApp',
    openEmail: 'Ouvrir l’e-mail',
    note: 'Votre message est prêt. Il ne reste qu’à l’envoyer.',
    demo: 'Voir une démo',
    demoText: {
      r: 'Bonjour, je gère un restaurant. Je voudrais voir comment marche Lokal360.',
      s: 'Bonjour, je gère une boutique. Je voudrais voir comment marche Lokal360.',
    },
    price: 'Demander le prix',
    priceText: {
      r: 'Bonjour, je gère un restaurant. La formule {plan} m’intéresse. Combien cela me coûterait-il en tout ?',
      s: 'Bonjour, je gère une boutique. La formule {plan} m’intéresse. Combien cela me coûterait-il en tout ?',
    },
    which: 'M’aider à choisir',
    whichText: {
      r: 'Bonjour, je gère un restaurant. Quelle formule me convient ?',
      s: 'Bonjour, je gère une boutique. Quelle formule me convient ?',
    },
  },

  footer: {
    text: 'Caisse et back-office pour restaurants et boutiques, Maurice',
    back: 'Revenir en haut',
    more: 'En savoir plus sur Lokal360',
    about: 'À propos',
    privacy: 'Confidentialité',
    terms: 'Conditions générales',
  },

  rail: {
    play: 'Lire',
    stop: 'Stop',
    playLabel: 'Lancer la visite',
    stopLabel: 'Arrêter la visite',
    invite: { r: 'Lancer : suivez une commande', s: 'Lancer : suivez une vente' },
    prices: 'Prix',
    kitchen: 'Cuisine',
    late: 'En retard',
    left: (name: string, n: number) => [name, `Reste ${n}`],
    short: { mine: 'Nouilles', curry: 'Crevettes', palmiste: 'Palmiste', patate: 'Patates', passion: 'Fruits', cafe: 'Café' },
    bill: 'L’addition',
    onSale: 'Sur la vente',
    items: (n: number) => `${n} ${n === 1 ? 'article' : 'articles'}`,
    vat: 'Dont TVA',
    sale: 'Cette vente',
    today: 'Aujourd’hui',
  },

  pull: {
    restaurant: {
      hero: 'Envoyer la commande',
      table: 'Vers la cuisine',
      kitchen: 'Vers l’addition',
      bill: 'Vers le stock',
      stock: 'Vers les comptes',
      books: 'Voir les formules',
    },
    shop: {
      hero: 'Suivre la vente',
      table: 'Vers la pesée',
      kitchen: 'Vers le paiement',
      bill: 'Vers les comptes',
      stock: '',
      books: 'Voir les formules',
    },
  },
  say: {
    restaurant: {
      hero: 'Touchez un plat et regardez ici',
      table: 'Le serveur l’envoie depuis la table',
      kitchen: 'La cuisine l’a déjà',
      bill: 'Payé, et noté',
      books: 'Déjà dans les ventes du jour',
    },
    shop: {
      hero: 'Touchez un produit et regardez ici',
      table: 'Scanné, et sur la vente',
      kitchen: 'Tapez les grammes, le prix suit',
      bill: 'Payé, avec la TVA calculée',
      books: 'Déjà dans les ventes du jour',
    },
    plans: 'Commencez petit, ajoutez plus tard',
    gear: 'Le matériel, si besoin',
    questions: 'Touchez une question pour lire la réponse',
    demo: 'Posez-nous toutes vos questions',
  },
}
