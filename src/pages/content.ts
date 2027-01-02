/**
 * Every word of the About, Privacy and Terms pages, in English and French. Change both together.
 * {{name}} is filled from company.ts, contact.ts or plans.ts. See fill() in page.ts.
 */
const p = (...lines: string[]) => lines.map((l) => `<p>${l}</p>`).join('')
const ul = (...lines: string[]) => `<ul>${lines.map((l) => `<li>${l}</li>`).join('')}</ul>`
type Part = { id: string; title: string; body: string }

export const en = {
  nav: {
    label: 'Pages',
    home: 'Lokal360, home',
    prices: 'Prices',
    hardware: 'Hardware',
    about: 'About us',
    privacy: 'Privacy policy',
    terms: 'Terms and conditions',
    demo: 'See a demo',
  },
  other: 'Français',
  soundOn: 'Turn sound on',
  soundOff: 'Turn sound off',
  more: 'More about Lokal360',
  foot: 'Till and back office for restaurants and shops, Mauritius',
  draft: (n: number) => `<b>${n} yellow ${n === 1 ? 'gap' : 'gaps'} to fill</b><span>Draft. This line goes away when the gaps are filled.</span>`,
  onPage: 'On this page',
  short: 'In short',
  read: 'Read',
  of: (n: number, all: number) => `${n} of ${all}`,

  about: {
    title: 'We make the till that does the rest',
    lead: 'Lokal360 is a till and back office for restaurants and shops in Mauritius. You enter a sale once, and everyone who needs it has it.',
    copies: 'One order, three copies',
    copiesText: 'Order pads have always had copies. Lokal360 works the same way, without the paper chase. Tap a copy.',
    group: 'The three copies',
    white: { who: 'White is for your customer', say: 'They get a clear receipt, and pay by cash, card or Juice.', foot: 'Guest copy' },
    yellow: {
      who: 'Yellow is for your team',
      say: 'The waiter sends the order from the table, and the kitchen has it straight away. No walking back to the till.',
      foot: 'Kitchen copy',
    },
    pink: {
      who: 'Pink is for you',
      say: 'The sale is already in your stock, your sales and your profit when you close. Nobody types it in again at night.',
      foot: 'Accounts copy',
    },
    total: 'Total',
    toMake: '4 to make',
    who: 'Who we make it for',
    trades: {
      restaurant: ['Restaurants', 'Tables, kitchen, split bills, recipes and stock.'],
      shop: ['Shops', 'Barcodes, products by piece or by kilo, and VAT receipts.'],
      cold: ['Cold storage', 'Sell by the kilo. Type the grams and the till works out the price.'],
      market: ['Mini markets', 'Import your products, scan, and see the day’s sales.'],
    },
    home: 'Made for how you work in Mauritius',
    local: [
      ['Juice, next to cash and card', 'However your customer pays, it is written down.'],
      ['English, French and Kreol', 'Each person chooses their own language in the back office.'],
      ['VAT on shop receipts', 'Shown at 15%, already inside the price.'],
      ['Payslips with CSG, NSF, PAYE and PRGF', 'Worked out from rates you control, with an export for your MRA return. In the Pro plan.'],
    ],
    know: 'Good to know before you choose',
    facts: [
      ['It needs internet', 'Every device needs a connection, because orders and accounts are shared live.'],
      ['Your bank still takes the cards', 'Keep your card machine. Lokal360 writes the payment down. It does not take the money.'],
      [
        'Hardware is separate',
        'We offer screens, thermal printers, barcode scanners, cash drawers and other equipment. They are not included in the plan price.',
      ],
      [
        'You can start small',
        'Starter includes {{starterUsers}} users. Add more people for {{extra}} each per month, or move to a bigger plan later.',
      ],
    ],
    demo: 'See it with your own menu',
  },

  privacy: {
    title: 'What we do with your information',
    lead: 'This covers our website, and the information your business keeps in Lokal360. Last updated 2 January 2027.',
    short: [
      'This website has no account, no adverts and no tracking.',
      'We receive your details only when you press send in WhatsApp or email.',
      'What your business enters in Lokal360 belongs to your business.',
      'We do not sell personal information.',
    ],
    parts: [
      {
        id: 'who',
        title: 'Who we are',
        body: p(
          'Lokal360 is run by {{company}}, business registration number {{brn}}, at {{address}}, Mauritius.',
          'For any question about your information, write to {{email}}.',
        ),
      },
      {
        id: 'website',
        title: 'When you visit this website',
        body: p(
          'You can read everything here without giving us your name. We do not use advertising or tracking cookies.',
          'Your browser remembers the language you use here, and whether you turned sound on, for your next visit. That stays on your device.',
          'Our website host, {{host}}, may keep technical records of visits, such as the internet address of your device, to keep the site running and safe.',
        ),
      },
      {
        id: 'message',
        title: 'When you write to us',
        body: p(
          'The form on our website prepares a message for you. It can hold your name, phone number, type of business, the plan and equipment you are interested in, how many people will use it, and what you need help with.',
          'The website does not keep what you type. We receive it only when you press send in WhatsApp or in your email. We use it to answer you, show you Lokal360 and prepare a price.',
          'WhatsApp belongs to Meta, and your email company is separate from us. They handle your message under their own privacy policies.',
        ),
      },
      {
        id: 'business',
        title: 'When your business uses Lokal360',
        body:
          p('Depending on your plan, your business can keep these in Lokal360:') +
          ul(
            'orders, sales, stock and suppliers',
            'its customer list',
            'staff files, attendance, leave and payslips',
            'invoices, expenses and accounts',
          ) +
          p(
            'Your business decides what goes in and why. We handle it only to provide Lokal360 to you and to help when you ask.',
            'If you work for, or buy from, a business that uses Lokal360, please speak to that business first about your information.',
          ),
      },
      {
        id: 'never',
        title: 'What we do not do',
        body: ul(
          'We do not sell personal information.',
          'We do not use your customer list to advertise to your customers.',
          'We do not take card payments for you. Lokal360 writes down that a bill was paid by card. Your bank’s machine handles the card itself.',
        ),
      },
      {
        id: 'see',
        title: 'Who can see it',
        body:
          p(
            'In the back office, staff see only their own page, with their payslips and leave. Owners see everything.',
            'Outside your business, information may be seen by:',
          ) +
          ul(
            'people on our team who need it to help you',
            'the companies that host Lokal360 for us: {{hosts}}',
            'the authorities, when the law requires it',
          ),
      },
      {
        id: 'long',
        title: 'How long we keep it',
        body: p(
          'Messages and demo requests: {{keepMessages}}.',
          'Your business’s information: for as long as you use Lokal360, then {{keepData}} so you can take a copy.',
          'We may keep some records longer when the law requires it, such as our own invoices.',
        ),
      },
      {
        id: 'safe',
        title: 'Keeping it safe',
        body: p(
          'We limit access to the people who need it to do their work.',
          'If personal information is lost or seen by someone who should not see it, we will tell the Data Protection Commissioner without undue delay and, where feasible, within 72 hours. If the risk to you is high, we will tell you too.',
        ),
      },
      {
        id: 'rights',
        title: 'Your rights',
        body:
          p('Under the Data Protection Act 2017 of Mauritius, you can ask us to:') +
          ul(
            'show you the information we hold about you',
            'correct it if it is wrong',
            'erase it, or limit how we use it',
            'stop using it, if you object',
          ) +
          p('Write to {{email}}. If you are not happy with our answer, you can complain to the Data Protection Office of Mauritius.'),
      },
      {
        id: 'change',
        title: 'If this policy changes',
        body: p(
          'We will put the new version on this page with its date. If the change matters to how we handle your business’s information, we will tell you before it starts.',
        ),
      },
    ] as Part[],
  },

  terms: {
    title: 'What you get, and what we both agree to',
    lead: 'These terms apply when your business uses Lokal360. Last updated 2 January 2027.',
    table: ['Plan', 'Price', 'Users included'],
    short: [
      'Each plan includes a number of users. An extra user is {{extra}} per month.',
      'Hardware is not included in the plan price.',
      'Every device needs internet.',
      'Your information belongs to you.',
    ],
    parts: [
      {
        id: 'agree',
        title: 'Who these terms are between',
        body: p(
          'These terms are between your business and {{company}}, business registration number {{brn}}, which runs Lokal360. By using Lokal360, you accept them for your business.',
        ),
      },
      {
        id: 'get',
        title: 'What you get',
        body: p(
          'You get the features of the plan you choose, in the version for your trade: restaurant, or shop, cold storage and mini market. The features of each plan are listed with our <a href="/#s-plans">prices</a>.',
          'A feature marked “coming soon”, such as AI Analytics, is not part of your plan until we release it.',
        ),
      },
      {
        id: 'users',
        title: 'Plans and users',
        body:
          '{{plans}}' +
          p(
            'You can add users beyond that number. Each extra user costs <b>{{extra}} per month</b>, on top of your plan.',
            'A user is one person who has access to Lokal360. Please give each person their own access.',
          ),
      },
      {
        id: 'pay',
        title: 'Paying for Lokal360',
        body: p(
          'The plan price is charged {{period}}. Prices {{vat}} VAT. You can pay by {{payBy}}.',
          'If a payment is late, we will remind you first. If it is still unpaid after {{lateAfter}}, we may pause your access until it is settled.',
          'If our prices change, we will tell you before the new price applies to you.',
        ),
      },
      {
        id: 'hardware',
        title: 'Hardware',
        body: p(
          'We offer screens, thermal printers, barcode scanners, cash drawers, and other devices and equipment the system needs.',
          'Hardware is not included in the plan price. We give you a price for it before you order. Warranty and returns: {{warranty}}.',
          'You may use equipment you already own if it works with Lokal360. Ask us and we will tell you.',
        ),
      },
      {
        id: 'need',
        title: 'What you need to run it',
        body: p(
          'You need an Android tablet or phone for the till, and a computer with a browser for the back office. Every device needs an internet connection. Without internet, Lokal360 cannot share orders, sales and accounts between your devices.',
        ),
      },
      {
        id: 'data',
        title: 'Your information',
        body: p(
          'What you enter in Lokal360 belongs to your business. If you leave, you can ask for a copy within {{keepData}}.',
          'Our <a href="/privacy.html">privacy policy</a> explains how we handle personal information.',
        ),
      },
      {
        id: 'you',
        title: 'What we ask of you',
        body: ul(
          'Enter correct prices, stock, payroll rates and staff details.',
          'Check your payslips, VAT and MRA return before you use or send them. Lokal360 works them out from the rates and figures you control. You remain responsible for what you declare.',
          'Tell your staff and customers when you keep their information, as the law asks.',
          'Keep access private, and remove people who leave.',
          'Do not use Lokal360 for anything unlawful, or try to break into it.',
        ),
      },
      {
        id: 'till',
        title: 'Payments from your customers',
        body: p(
          'Lokal360 records how a bill was paid: cash, card or Juice. It does not take, hold or transfer the money. Questions about a card or Juice payment go to your bank or payment provider.',
        ),
      },
      {
        id: 'help',
        title: 'Help and updates',
        body: p(
          'You can reach us by {{supportBy}}, {{supportHours}}.',
          'We update Lokal360 from time to time. If we plan work that will stop it for a while, we will try to tell you beforehand and keep it outside busy hours.',
        ),
      },
      {
        id: 'end',
        title: 'Ending the agreement',
        body: p(
          'You can stop by telling us {{notice}} before. Refunds: {{refunds}}.',
          'We may end the agreement if you break these terms and do not put it right after we tell you.',
        ),
      },
      {
        id: 'limit',
        title: 'If something goes wrong',
        body: p(
          'Tell us and we will work to put it right. Our responsibility for losses is limited to {{limit}}.',
          'Nothing in these terms removes a right the law gives you.',
        ),
      },
      {
        id: 'law',
        title: 'The law that applies',
        body: p('The law of Mauritius applies to these terms, and the courts of Mauritius decide any dispute we cannot settle by talking.'),
      },
    ] as Part[],
  },
}

export type PageCopy = typeof en

export const fr: PageCopy = {
  nav: {
    label: 'Pages',
    home: 'Lokal360, accueil',
    prices: 'Prix',
    hardware: 'Matériel',
    about: 'À propos',
    privacy: 'Confidentialité',
    terms: 'Conditions générales',
    demo: 'Voir une démo',
  },
  other: 'English',
  soundOn: 'Activer le son',
  soundOff: 'Couper le son',
  more: 'En savoir plus sur Lokal360',
  foot: 'Caisse et back-office pour restaurants et boutiques, Maurice',
  draft: (n) =>
    `<b>${n} ${n === 1 ? 'espace jaune' : 'espaces jaunes'} à remplir</b><span>Brouillon. Cette ligne disparaît quand tout est rempli.</span>`,
  onPage: 'Sur cette page',
  short: 'En bref',
  read: 'Lu',
  of: (n, all) => `${n} sur ${all}`,

  about: {
    title: 'Nous faisons la caisse qui fait le reste',
    lead: 'Lokal360 est une caisse et un back-office pour les restaurants et les boutiques à Maurice. Vous entrez une vente une fois, et tous ceux qui en ont besoin l’ont.',
    copies: 'Une commande, trois copies',
    copiesText: 'Les carnets de commande ont toujours eu des copies. Lokal360 fait pareil, sans courir après le papier. Touchez une copie.',
    group: 'Les trois copies',
    white: {
      who: 'La blanche est pour votre client',
      say: 'Il reçoit un reçu clair et paie en espèces, par carte ou avec Juice.',
      foot: 'Copie client',
    },
    yellow: {
      who: 'La jaune est pour votre équipe',
      say: 'Le serveur envoie la commande depuis la table et la cuisine l’a tout de suite. Plus besoin de retourner à la caisse.',
      foot: 'Copie cuisine',
    },
    pink: {
      who: 'La rose est pour vous',
      say: 'À la fermeture, la vente est déjà dans votre stock, vos ventes et votre bénéfice. Personne ne la retape le soir.',
      foot: 'Copie comptes',
    },
    total: 'Total',
    toMake: '4 à faire',
    who: 'Pour qui nous le faisons',
    trades: {
      restaurant: ['Restaurants', 'Tables, cuisine, addition partagée, recettes et stock.'],
      shop: ['Boutiques', 'Codes-barres, produits à la pièce ou au kilo, et reçus avec TVA.'],
      cold: ['Cold storage', 'Vendez au kilo. Tapez les grammes et la caisse calcule le prix.'],
      market: ['Supérettes', 'Importez vos produits, scannez et voyez les ventes du jour.'],
    },
    home: 'Fait pour votre façon de travailler à Maurice',
    local: [
      ['Juice, à côté des espèces et de la carte', 'Quel que soit le paiement de votre client, il est noté.'],
      ['Anglais, français et kreol', 'Chaque personne choisit sa langue dans le back-office.'],
      ['La TVA sur les reçus de boutique', 'Affichée à 15 %, déjà comprise dans le prix.'],
      [
        'Fiches de paie avec CSG, NSF, PAYE et PRGF',
        'Calculées avec des taux que vous contrôlez, avec un export pour votre déclaration MRA. Dans la formule Pro.',
      ],
    ],
    know: 'Bon à savoir avant de choisir',
    facts: [
      ['Il faut internet', 'Chaque appareil a besoin d’une connexion, car les commandes et les comptes sont partagés en direct.'],
      ['Votre banque encaisse toujours les cartes', 'Gardez votre terminal de paiement. Lokal360 note le paiement. Il n’encaisse pas l’argent.'],
      [
        'Le matériel est à part',
        'Nous proposons des écrans, des imprimantes thermiques, des lecteurs de codes-barres, des tiroirs-caisses et d’autres équipements. Ils ne sont pas compris dans le prix de la formule.',
      ],
      [
        'Vous pouvez commencer petit',
        'Starter comprend {{starterUsers}} utilisateurs. Ajoutez des personnes pour {{extra}} chacune par mois, ou passez à une formule plus grande plus tard.',
      ],
    ],
    demo: 'Voyez-le avec votre menu',
  },

  privacy: {
    title: 'Ce que nous faisons de vos informations',
    lead: 'Cette page couvre notre site web et les informations que votre entreprise garde dans Lokal360. Dernière mise à jour : 2 janvier 2027.',
    short: [
      'Ce site n’a ni compte, ni publicité, ni suivi.',
      'Nous recevons vos coordonnées seulement quand vous appuyez sur envoyer dans WhatsApp ou votre email.',
      'Ce que votre entreprise entre dans Lokal360 appartient à votre entreprise.',
      'Nous ne vendons pas d’informations personnelles.',
    ],
    parts: [
      {
        id: 'who',
        title: 'Qui nous sommes',
        body: p(
          'Lokal360 est géré par {{company}}, numéro d’enregistrement (BRN) {{brn}}, à {{address}}, Maurice.',
          'Pour toute question sur vos informations, écrivez à {{email}}.',
        ),
      },
      {
        id: 'website',
        title: 'Quand vous visitez ce site',
        body: p(
          'Vous pouvez tout lire ici sans nous donner votre nom. Nous n’utilisons pas de cookies de publicité ou de suivi.',
          'Votre navigateur retient la langue que vous utilisez ici, et si vous avez activé le son, pour votre prochaine visite. Cela reste sur votre appareil.',
          'L’hébergeur du site, {{host}}, peut garder des données techniques sur les visites, comme l’adresse internet de votre appareil, pour faire fonctionner et protéger le site.',
        ),
      },
      {
        id: 'message',
        title: 'Quand vous nous écrivez',
        body: p(
          'Le formulaire du site prépare un message pour vous. Il peut contenir votre nom, votre téléphone, votre type de commerce, la formule et le matériel qui vous intéressent, le nombre de personnes qui l’utiliseront et ce dont vous avez besoin.',
          'Le site ne garde pas ce que vous tapez. Nous le recevons seulement quand vous appuyez sur envoyer dans WhatsApp ou dans votre email. Nous l’utilisons pour vous répondre, vous montrer Lokal360 et préparer un prix.',
          'WhatsApp appartient à Meta, et votre service d’email est séparé de nous. Ils traitent votre message selon leurs propres règles de confidentialité.',
        ),
      },
      {
        id: 'business',
        title: 'Quand votre entreprise utilise Lokal360',
        body:
          p('Selon votre formule, votre entreprise peut garder dans Lokal360 :') +
          ul(
            'les commandes, les ventes, le stock et les fournisseurs',
            'sa liste de clients',
            'les dossiers du personnel, les présences, les congés et les fiches de paie',
            'les factures, les dépenses et les comptes',
          ) +
          p(
            'Votre entreprise décide de ce qu’elle y met et pourquoi. Nous traitons ces informations seulement pour vous fournir Lokal360 et vous aider quand vous le demandez.',
            'Si vous travaillez pour une entreprise qui utilise Lokal360, ou si vous en êtes client, parlez-lui d’abord de vos informations.',
          ),
      },
      {
        id: 'never',
        title: 'Ce que nous ne faisons pas',
        body: ul(
          'Nous ne vendons pas d’informations personnelles.',
          'Nous n’utilisons pas votre liste de clients pour leur faire de la publicité.',
          'Nous n’encaissons pas les cartes pour vous. Lokal360 note qu’une addition a été payée par carte. C’est le terminal de votre banque qui traite la carte.',
        ),
      },
      {
        id: 'see',
        title: 'Qui peut les voir',
        body:
          p(
            'Dans le back-office, un employé voit seulement sa page, avec ses fiches de paie et ses congés. Le propriétaire voit tout.',
            'En dehors de votre entreprise, ces informations peuvent être vues par :',
          ) +
          ul(
            'les personnes de notre équipe qui en ont besoin pour vous aider',
            'les sociétés qui hébergent Lokal360 pour nous : {{hosts}}',
            'les autorités, quand la loi l’exige',
          ),
      },
      {
        id: 'long',
        title: 'Combien de temps nous les gardons',
        body: p(
          'Messages et demandes de démo : {{keepMessages}}.',
          'Informations de votre entreprise : tant que vous utilisez Lokal360, puis {{keepData}} pour que vous puissiez en prendre une copie.',
          'Nous pouvons garder certains documents plus longtemps quand la loi l’exige, comme nos propres factures.',
        ),
      },
      {
        id: 'safe',
        title: 'Comment nous les protégeons',
        body: p(
          'Nous limitons l’accès aux personnes qui en ont besoin pour leur travail.',
          'Si des informations personnelles sont perdues ou vues par quelqu’un qui ne devrait pas les voir, nous prévenons le Data Protection Commissioner sans retard injustifié et, si possible, dans les 72 heures. Si le risque pour vous est élevé, nous vous prévenons aussi.',
        ),
      },
      {
        id: 'rights',
        title: 'Vos droits',
        body:
          p('Selon le Data Protection Act 2017 de Maurice, vous pouvez nous demander de :') +
          ul(
            'vous montrer les informations que nous avons sur vous',
            'les corriger si elles sont fausses',
            'les effacer, ou limiter leur utilisation',
            'ne plus les utiliser, si vous vous y opposez',
          ) +
          p('Écrivez à {{email}}. Si notre réponse ne vous convient pas, vous pouvez porter plainte auprès du Data Protection Office de Maurice.'),
      },
      {
        id: 'change',
        title: 'Si cette page change',
        body: p(
          'Nous mettrons la nouvelle version ici avec sa date. Si le changement touche la façon dont nous traitons les informations de votre entreprise, nous vous préviendrons avant.',
        ),
      },
    ],
  },

  terms: {
    title: 'Ce que vous recevez, et ce que nous acceptons tous les deux',
    lead: 'Ces conditions s’appliquent quand votre entreprise utilise Lokal360. Dernière mise à jour : 2 janvier 2027.',
    table: ['Formule', 'Prix', 'Utilisateurs compris'],
    short: [
      'Chaque formule comprend un nombre d’utilisateurs. Un utilisateur en plus coûte {{extra}} par mois.',
      'Le matériel n’est pas compris dans le prix de la formule.',
      'Chaque appareil a besoin d’internet.',
      'Vos informations vous appartiennent.',
    ],
    parts: [
      {
        id: 'agree',
        title: 'Entre qui et qui',
        body: p(
          'Ces conditions sont entre votre entreprise et {{company}}, numéro d’enregistrement (BRN) {{brn}}, qui gère Lokal360. En utilisant Lokal360, vous les acceptez pour votre entreprise.',
        ),
      },
      {
        id: 'get',
        title: 'Ce que vous recevez',
        body: p(
          'Vous recevez les fonctions de la formule choisie, dans la version de votre métier : restaurant, ou boutique, cold storage et supérette. Les fonctions de chaque formule sont avec nos <a href="/#s-plans">prix</a>.',
          'Une fonction marquée « bientôt », comme AI Analytics, ne fait pas partie de votre formule tant qu’elle n’est pas sortie.',
        ),
      },
      {
        id: 'users',
        title: 'Formules et utilisateurs',
        body:
          '{{plans}}' +
          p(
            'Vous pouvez ajouter des utilisateurs au-delà de ce nombre. Chaque utilisateur en plus coûte <b>{{extra}} par mois</b>, en plus de votre formule.',
            'Un utilisateur est une personne qui a accès à Lokal360. Donnez à chacun son propre accès.',
          ),
      },
      {
        id: 'pay',
        title: 'Payer Lokal360',
        body: p(
          'Le prix de la formule est facturé {{period}}. Les prix {{vat}} la TVA. Vous pouvez payer par {{payBy}}.',
          'Si un paiement est en retard, nous vous le rappelons d’abord. S’il n’est toujours pas réglé après {{lateAfter}}, nous pouvons suspendre votre accès jusqu’au paiement.',
          'Si nos prix changent, nous vous prévenons avant que le nouveau prix s’applique à vous.',
        ),
      },
      {
        id: 'hardware',
        title: 'Matériel',
        body: p(
          'Nous proposons des écrans, des imprimantes thermiques, des lecteurs de codes-barres, des tiroirs-caisses et les autres appareils et équipements nécessaires au système.',
          'Le matériel n’est pas compris dans le prix de la formule. Nous vous donnons son prix avant votre commande. Garantie et retours : {{warranty}}.',
          'Vous pouvez utiliser le matériel que vous avez déjà s’il fonctionne avec Lokal360. Demandez-nous, nous vous le dirons.',
        ),
      },
      {
        id: 'need',
        title: 'Ce qu’il vous faut',
        body: p(
          'Il vous faut une tablette ou un téléphone Android pour la caisse, et un ordinateur avec un navigateur pour le back-office. Chaque appareil a besoin d’internet. Sans internet, Lokal360 ne peut pas partager les commandes, les ventes et les comptes entre vos appareils.',
        ),
      },
      {
        id: 'data',
        title: 'Vos informations',
        body: p(
          'Ce que vous entrez dans Lokal360 appartient à votre entreprise. Si vous partez, vous pouvez demander une copie pendant {{keepData}}.',
          'Notre <a href="/privacy.html">page de confidentialité</a> explique comment nous traitons les informations personnelles.',
        ),
      },
      {
        id: 'you',
        title: 'Ce que nous vous demandons',
        body: ul(
          'Entrez des prix, un stock, des taux de paie et des informations du personnel corrects.',
          'Vérifiez vos fiches de paie, votre TVA et votre déclaration MRA avant de les utiliser ou de les envoyer. Lokal360 les calcule avec les taux et les chiffres que vous contrôlez. Vous restez responsable de ce que vous déclarez.',
          'Prévenez votre personnel et vos clients quand vous gardez leurs informations, comme la loi le demande.',
          'Gardez vos accès privés et retirez ceux des personnes qui partent.',
          'N’utilisez pas Lokal360 pour quelque chose d’illégal et n’essayez pas d’y entrer de force.',
        ),
      },
      {
        id: 'till',
        title: 'Les paiements de vos clients',
        body: p(
          'Lokal360 note comment une addition a été payée : espèces, carte ou Juice. Il n’encaisse pas, ne garde pas et ne transfère pas l’argent. Pour une question sur un paiement par carte ou Juice, voyez votre banque ou votre service de paiement.',
        ),
      },
      {
        id: 'help',
        title: 'Aide et mises à jour',
        body: p(
          'Vous pouvez nous joindre par {{supportBy}}, {{supportHours}}.',
          'Nous mettons Lokal360 à jour de temps en temps. Si des travaux doivent l’arrêter un moment, nous essayons de vous prévenir avant et de les faire en dehors des heures chargées.',
        ),
      },
      {
        id: 'end',
        title: 'Arrêter',
        body: p(
          'Vous pouvez arrêter en nous prévenant {{notice}} avant. Remboursements : {{refunds}}.',
          'Nous pouvons mettre fin à l’accord si vous ne respectez pas ces conditions et ne corrigez pas le problème après notre message.',
        ),
      },
      {
        id: 'limit',
        title: 'Si quelque chose ne va pas',
        body: p(
          'Dites-le-nous et nous ferons le nécessaire pour le régler. Notre responsabilité pour les pertes est limitée à {{limit}}.',
          'Rien dans ces conditions ne retire un droit que la loi vous donne.',
        ),
      },
      {
        id: 'law',
        title: 'La loi qui s’applique',
        body: p(
          'La loi de Maurice s’applique à ces conditions, et les tribunaux de Maurice décident de tout désaccord que nous ne pouvons pas régler en parlant.',
        ),
      },
    ],
  },
}
