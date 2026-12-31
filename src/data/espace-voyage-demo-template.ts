// Modèle fictif pour l’éditeur de démonstration (aucune donnée client).
export const demoTemplate = {
  "title": "Slovénie",
  "traveller": "Camille",
  "dates": "Du [date] au [date]",
  "duration": "5 jours / 4 nuits",
  "transport": "Train & bus",
  "intro": "L’Europe verte, entre Alpes et Adriatique. Un voyage pensé pour prendre le temps.",
  "count": 2,
  "fee": 59,
  "days": [
    {
      "day": 1,
      "title": "Cap vers les Alpes",
      "place": "Paris · Zurich",
      "night": "Train de nuit, couchette 6 personnes à confirmer",
      "transport": "TGV Lyria + ÖBB Nightjet",
      "summary": "De Paris à Zurich, puis cap sur Bled au fil des rails : une journée entre paysages suisses et aventure nocturne.",
      "moments": [
        [
          "Départ",
          "Paris-Gare-de-Lyon → Zurich",
          "TGV Lyria en seconde classe. Date, heure de départ et d’arrivée et numéro exact du train à renseigner."
        ],
        [
          "Soirée",
          "Zurich → Lesce-Bled",
          "Train de nuit Nightjet vers Zagreb. Installation en couchette de six places, sous réserve de disponibilité. Heure et numéro à confirmer à la réservation."
        ]
      ],
      "tip": "Garde du temps pour la correspondance et vérifie les conditions des billets séparés.",
      "plan": "Option du carnet : autre liaison via Stuttgart, Bregenz ou Villach, à vérifier selon les dates.",
      "map": "Zurich main train station",
      "links": [
        [
          "SNCF Connect",
          "https://www.sncf-connect.com/"
        ],
        [
          "ÖBB Nightjet",
          "https://www.nightjet.com/fr/"
        ]
      ]
    },
    {
      "day": 2,
      "title": "Le charme du lac de Bled",
      "place": "Bled",
      "night": "Bled",
      "transport": "Bus et marche",
      "summary": "Entre lac turquoise, points de vue et gorges, une première journée au cœur de la nature slovène.",
      "moments": [
        [
          "Arrivée",
          "Gare de Lesce-Bled → lac de Bled",
          "Depuis la sortie de la gare, traverse la route vers l’arrêt de bus. Le carnet prévoit environ 10 à 12 minutes de trajet et 2 € indicatifs. Consigne Stasher : exemple à 4,49 € la journée, à vérifier."
        ],
        [
          "Matin",
          "Le lac et les belvédères",
          "Petit-déjeuner à Bled puis promenade autour du lac. Randonnées facultatives : Ojstrica ou Mala Osojnica, selon la météo et ton énergie."
        ],
        [
          "Après-midi",
          "Les gorges de Vintgar",
          "Navette Vintgar Shuttle e-bus depuis la gare routière de Bled, près du Bled Rose Hotel, via le parking LIP. Fréquence indicative du carnet : 15 minutes. Entrée adulte estimée à 15 €. À réserver et vérifier selon la saison."
        ],
        [
          "Soir",
          "Un peu de gourmandise",
          "Soirée libre et dégustation de la kremšnita, le gâteau à la crème de Bled."
        ]
      ],
      "tip": "J’ai adoré le lac et les gorges en mai, malgré la météo capricieuse. Prévois un vêtement de pluie.",
      "plan": "Château de Bled selon ses horaires. En hiver, promenade accessible autour du lac si les conditions le permettent.",
      "map": "Lake Bled Slovenia",
      "links": [
        [
          "Arriva",
          "https://arriva.si/en/"
        ],
        [
          "Stasher",
          "https://stasher.com/"
        ],
        [
          "AllTrails",
          "https://www.alltrails.com/"
        ],
        [
          "Gorges de Vintgar",
          "https://vintgar.si/"
        ]
      ]
    },
    {
      "day": 3,
      "title": "Une parenthèse à Bohinj",
      "place": "Bled · Bohinj",
      "night": "Bohinj",
      "transport": "Bus et marche",
      "summary": "Une journée pour respirer, découvrir le lac et prendre le temps d’observer la nature.",
      "moments": [
        [
          "Matin",
          "En route vers Bohinj",
          "Bus envisagé A345 depuis la gare routière de Bled vers l’arrêt Bohinjsko jezero/lake ; numéro, horaires et fréquence à confirmer. Alternative : train depuis Bled Jezero, moins fréquent."
        ],
        [
          "Matin / midi",
          "Les gorges de Mostnica",
          "Trajet en bus indicatif de 25 min. Randonnée facultative : gorges, petits ponts, vallée de Voje et cascade, parcours complet d’environ 12 km depuis Stara Fužina. Option courte : gorges seules."
        ],
        [
          "Fin d’après-midi",
          "Au bord du lac",
          "Balade autour du lac, possibilité de marcher une partie du trajet puis de revenir en bus ou en bateau depuis Ukanc."
        ],
        [
          "Autres envies",
          "Vélo, Vogel ou musée",
          "Téléphérique du mont Vogel selon ouverture et météo. Balade à vélo depuis Bohinjska Bistrica. Musée de l’alpage en cas de pluie ou de neige : estimation du carnet 3,50 €."
        ],
        [
          "Soir",
          "Temps libre",
          "Nuit à Bohinj. En saison froide, adapter les activités à la durée du jour et à l’état des sentiers."
        ]
      ],
      "tip": "Étape sélectionnée avec soin, pas présentée comme testée. Prévoir un pique-nique et adapter la randonnée à son niveau et à la météo.",
      "plan": "Musée de l’alpage, promenade accessible ; éviter un sentier verglacé ou fermé. Bus publics de Bohinj : exemple de 2 € / 24 h à vérifier.",
      "map": "Lake Bohinj Slovenia",
      "links": [
        [
          "Bus de Bohinj",
          "https://www.bohinj.si/organised-transport/"
        ],
        [
          "Arriva",
          "https://arriva.si/en/"
        ],
        [
          "Office du tourisme de Bohinj",
          "https://tdbohinj.si/"
        ]
      ]
    },
    {
      "day": 4,
      "title": "Ljubljana, à ton rythme",
      "place": "Bohinj · Ljubljana",
      "night": "Train de nuit, couchette 6 personnes à confirmer",
      "transport": "Bus, marche et Nightjet",
      "summary": "Une capitale verdoyante, des places animées et une dernière promenade avant le retour.",
      "moments": [
        [
          "Matin",
          "Bohinj Ukanc → Ljubljana AP",
          "Bus envisagé depuis Ukanc. Départ, arrivée et numéro à compléter. Depuis la gare, le centre se rejoint à pied. Consignes à la gare : exemple de 3 à 6 € selon le sac."
        ],
        [
          "Matinée",
          "Le centre historique",
          "Place Prešeren et Triple Pont, Pont des Dragons, marché central, vieilles ruelles et berges de la Ljubljanica."
        ],
        [
          "Après-midi",
          "Le château et les berges",
          "Château de Ljubljana à pied ou en funiculaire, entrée adulte indicative du carnet : 17,10 €. En fin de journée, parc Tivoli ou temps libre."
        ],
        [
          "Soir",
          "Le train de nuit vers Zurich",
          "Nightjet vers Zurich, numéro et heure de départ à confirmer sur le billet. Couchette de six places envisagée."
        ]
      ],
      "tip": "J’ai apprécié le calme de Ljubljana et sa végétation. Une demi-journée peut suffire pour découvrir le centre.",
      "plan": "En cas de pluie : Musée de la ville de Ljubljana, exemple adulte 10 € à vérifier.",
      "map": "Ljubljana Slovenia",
      "links": [
        [
          "Arriva",
          "https://arriva.si/en/"
        ],
        [
          "Visit Ljubljana",
          "https://www.visitljubljana.com/"
        ],
        [
          "ÖBB Nightjet",
          "https://www.nightjet.com/fr/"
        ]
      ]
    },
    {
      "day": 5,
      "title": "Derniers kilomètres",
      "place": "Zurich · Paris",
      "night": "Retour chez toi",
      "transport": "TGV Lyria",
      "summary": "Le retour en train, avec encore de beaux souvenirs en tête.",
      "moments": [
        [
          "Matin",
          "Arrivée à Zurich",
          "Heure d’arrivée à confirmer sur le billet. Prévoir une marge réaliste entre le Nightjet et le TGV."
        ],
        [
          "Retour",
          "Zurich → Paris-Gare-de-Lyon",
          "TGV Lyria, seconde classe envisagée. Date, numéro, départ et arrivée à renseigner."
        ]
      ],
      "tip": "Vérifie les conditions de réacheminement, notamment lorsque les billets sont séparés, et conserve tes documents de voyage.",
      "plan": "En cas de retard, contacter les transporteurs concernés et vérifier les alternatives.",
      "map": "Paris Gare de Lyon",
      "links": [
        [
          "SNCF Connect",
          "https://www.sncf-connect.com/"
        ],
        [
          "ÖBB Nightjet",
          "https://www.nightjet.com/fr/"
        ]
      ]
    }
  ],
  "legs": [
    {
      "day": 1,
      "from": "Paris-Gare-de-Lyon",
      "to": "Zurich",
      "service": "TGV Lyria",
      "num": "À renseigner",
      "duration": "4 h 04",
      "price": "34 €",
      "details": "2e classe · exemple non échangeable et non remboursable",
      "alt": "Train via Stuttgart à étudier",
      "site": "SNCF Connect",
      "url": "https://www.sncf-connect.com/",
      "date": "À compléter",
      "dep": "--:--",
      "arr": "--:--"
    },
    {
      "day": 1,
      "from": "Zurich",
      "to": "Lesce-Bled",
      "service": "ÖBB Nightjet",
      "num": "À confirmer",
      "duration": "12 h 25",
      "price": "49,90 €",
      "details": "Couchette 6 places envisagée · conditions et bagages à vérifier",
      "alt": "Correspondance via Bregenz ou Villach à étudier",
      "site": "ÖBB Nightjet",
      "url": "https://www.nightjet.com/fr/",
      "date": "À compléter",
      "dep": "--:--",
      "arr": "--:--"
    },
    {
      "day": 2,
      "from": "Gare de Lesce-Bled",
      "to": "Lac de Bled",
      "service": "Bus Arriva",
      "num": "À renseigner",
      "duration": "12 min",
      "price": "2 €",
      "details": "Paiement dans le bus ou en ligne, à confirmer",
      "alt": "Marche : environ 52 min dans le carnet, selon conditions",
      "site": "Arriva",
      "url": "https://arriva.si/en/",
      "date": "À compléter",
      "dep": "--:--",
      "arr": "--:--"
    },
    {
      "day": 3,
      "from": "Gare routière de Bled",
      "to": "Bohinjsko jezero / lake",
      "service": "Bus Arriva",
      "num": "A345 envisagé, à confirmer",
      "duration": "40 min",
      "price": "4,50 €",
      "details": "Paiement dans le bus ou en ligne, à confirmer",
      "alt": "Autres bus de la journée ou train depuis Bled Jezero",
      "site": "Arriva",
      "url": "https://arriva.si/en/",
      "date": "À compléter",
      "dep": "--:--",
      "arr": "--:--"
    },
    {
      "day": 4,
      "from": "Bohinj Ukanc",
      "to": "Ljubljana AP",
      "service": "Bus Arriva",
      "num": "À renseigner",
      "duration": "2 h 07",
      "price": "10 €",
      "details": "Arrêt, mode de paiement et horaire à confirmer",
      "alt": "Autre bus régulier selon la date",
      "site": "Arriva",
      "url": "https://arriva.si/en/",
      "date": "À compléter",
      "dep": "--:--",
      "arr": "--:--"
    },
    {
      "day": 4,
      "from": "Ljubljana",
      "to": "Zurich",
      "service": "ÖBB Nightjet",
      "num": "À confirmer",
      "duration": "11 h 10",
      "price": "34,90 €",
      "details": "Couchette 6 places envisagée · conditions à vérifier",
      "alt": "Correspondance via Bregenz ou Villach à étudier",
      "site": "ÖBB Nightjet",
      "url": "https://www.nightjet.com/fr/",
      "date": "À compléter",
      "dep": "--:--",
      "arr": "--:--"
    },
    {
      "day": 5,
      "from": "Zurich",
      "to": "Paris-Gare-de-Lyon",
      "service": "TGV Lyria",
      "num": "À renseigner",
      "duration": "4 h 04",
      "price": "39 €",
      "details": "2e classe · exemple non échangeable et non remboursable",
      "alt": "Autre liaison via Stuttgart à étudier",
      "site": "SNCF Connect",
      "url": "https://www.sncf-connect.com/",
      "date": "À compléter",
      "dep": "--:--",
      "arr": "--:--"
    }
  ],
  "lodging": [
    {
      "name": "Bus Station Beds",
      "city": "Bled",
      "type": "Auberge · chambre de 4",
      "reason": "Bien placée pour le bus et pour rejoindre le lac.",
      "price": "38 €",
      "unit": "Unité et disponibilité à confirmer",
      "url": "https://www.booking.com/hotel/si/bus-station-beds.fr.html"
    },
    {
      "name": "Cozy rooms in the center of Bled",
      "city": "Bled",
      "type": "Chambre individuelle",
      "reason": "À proximité du lac.",
      "price": "58 €",
      "unit": "Unité et disponibilité à confirmer",
      "url": "https://www.booking.com/hotel/si/cozy-rooms-in-the-center-of-bled-by-the-lake.fr.html"
    },
    {
      "name": "Hostel pod Voglom",
      "city": "Bohinj",
      "type": "Dortoir de 4 personnes",
      "reason": "Emplacement au bord du lac, petit-déjeuner indiqué dans le carnet.",
      "price": "32 €",
      "unit": "Unité et disponibilité à confirmer",
      "url": "https://www.booking.com/hotel/si/hostel-pod-voglom.fr.html"
    }
  ],
  "restaurants": [
    {
      "name": "Gostilna Vida",
      "loc": "Ljubljana · Gornji trg 15",
      "text": "Restaurant apprécié personnellement par Elsa, avec des options végétariennes.",
      "price": "20 à 40 €",
      "tag": "Testé par Elsa",
      "site": "https://gostilnavida.com",
      "map": "Gostilna Vida Ljubljana"
    },
    {
      "name": "Julija Restaurant",
      "loc": "Ljubljana · Stari trg 9",
      "text": "Une carte entre spécialités slovènes et plats internationaux.",
      "price": "20 à 45 €",
      "tag": "Sélection du carnet",
      "map": "Julija Restaurant Ljubljana",
      "site": "https://julijarestaurant.com/index.html",
      "phone": "+386 1 425 64 63"
    },
    {
      "name": "Slaščičarna Zima",
      "loc": "Bled · Grajska cesta 3",
      "text": "Une pause gourmande pour découvrir la kremšnita.",
      "price": "Petit budget",
      "tag": "Curiosité gourmande",
      "site": "https://slascicarna-zima.si",
      "map": "Slaščičarna Zima Bled"
    }
  ],
  "budget": [
    [
      "Transport longue distance",
      161.4
    ],
    [
      "Transports locaux",
      16.5
    ],
    [
      "Hébergement",
      70
    ],
    [
      "Repas",
      175
    ],
    [
      "Activités",
      32.1
    ],
    [
      "Marge pour imprévus",
      50
    ]
  ],
  "checks": [
    "Billets de train et de bus achetés et téléchargés",
    "Correspondances et marges vérifiées",
    "Hébergements réservés et confirmations enregistrées",
    "Conditions d’annulation relues",
    "Cartes et adresses enregistrées hors ligne",
    "Documents d’identité et assurance vérifiés",
    "Moyens de paiement et solution de secours préparés",
    "Téléphone et batterie externe prêts",
    "Météo vérifiée et sac adapté"
  ],
  "practical": [
    [
      "Documents et formalités",
      "À vérifier selon la nationalité et les dates du client. Vérifier la validité des documents pour la Slovénie et les pays de transit.",
      "France Diplomatie",
      "https://www.diplomatie.gouv.fr/fr/information-par-pays/slovenie/"
    ],
    [
      "Téléphone et internet",
      "Vérifie les conditions d’itinérance de ton forfait, notamment pendant le passage en Suisse, ainsi que l’enveloppe de données disponible.",
      ""
    ],
    [
      "Monnaie et paiements",
      "Le carnet prévoit des euros, une carte et un peu d’espèces pour les petits achats. Pense également à une solution de secours.",
      ""
    ],
    [
      "Météo et équipement",
      "Chaussures adaptées, veste imperméable, vêtement chaud, protection solaire et petit sac à dos. Vérifier la météo, les sentiers et les ouvertures avant les randonnées.",
      "Office du tourisme de Bled",
      "https://www.bled.si/fr/"
    ],
    [
      "Santé et assurance",
      "Vérifie les conditions de la carte européenne d’assurance maladie et les garanties de ton assurance ou carte bancaire avant le séjour, y compris le transit.",
      "Ameli",
      "https://www.ameli.fr/assure/droits-demarches/europe-international/protection-sociale-etranger/vacances-etranger"
    ],
    [
      "Sécurité et contacts",
      "Le document de travail indique le 112 (urgences), le 113 (police) et le 1987 (assistance routière AMZS). Ces informations doivent être vérifiées sur les sources officielles avant livraison.",
      "France Diplomatie",
      "https://www.diplomatie.gouv.fr/fr/information-par-pays/slovenie/"
    ]
  ]
};
