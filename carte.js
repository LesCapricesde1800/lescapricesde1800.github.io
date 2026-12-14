/* =====================================================================
   LES CAPRICES DE 1800 — CONTENU DE LA CARTE
   ---------------------------------------------------------------------
   C'est le SEUL fichier à modifier pour changer un plat ou un prix.
   Chaque texte existe en français (fr) et en anglais (en).

   Un plat :
     { nom: { fr: "...", en: "..." },
       desc: { fr: "...", en: "..." },        // facultatif
       prix: "12 €",
       allergenes: ["gluten", "lait"],       // facultatif, voir liste en bas
       badges: ["signature"] }               // facultatif : signature, vegetarien, sansgluten

   Laisser allergenes vide ([]) affiche « renseignez-vous auprès de notre équipe ».
   ===================================================================== */

window.CARTE = {
  groupes: [
    /* ------------------------------------------------------------ CUISINE */
    { id: "cuisine", fr: "Cuisine", en: "Kitchen", sections: [
      { titre: "entrees", en: "Starters", plats: [
        { nom: { fr: "Saumon fumé", en: "Smoked salmon" }, desc: { fr: "Assiette de saumon fumé, salade, avocat", en: "Smoked salmon platter, salad, avocado" }, prix: "12 €", allergenes: [], badges: [] },
        { nom: { fr: "Assiette du Chef", en: "The Chef's platter" }, desc: { fr: "Assiette de charcuterie", en: "Charcuterie platter" }, prix: "12 €", allergenes: [], badges: [] },
        { nom: { fr: "Salade Burrata", en: "Burrata salad" }, desc: { fr: "Mâche, burrata, pain toasté, balsamique citronné", en: "Lamb's lettuce, burrata, toast, lemon balsamic sauce" }, prix: "12 €", allergenes: [], badges: [] },
        { nom: { fr: "Potage de légumes", en: "Vegetable soup" }, desc: { fr: "Légumes de saison", en: "Seasonal vegetables" }, prix: "8 €", allergenes: [], badges: [] },
        { nom: { fr: "Œuf poché", en: "Poached egg" }, desc: { fr: "Œuf poché sur toasts", en: "Poached egg on toast" }, prix: "8 €", allergenes: [], badges: [] }
      ]},
      { titre: "salades", en: "Salads", plats: [
        { nom: { fr: "La César", en: "Caesar" }, desc: { fr: "Salade verte, poulet pané, tomates, croûtons, parmesan", en: "Romaine salad, breaded chicken, tomatoes, croutons, parmesan cheese" }, prix: "17 €", allergenes: [], badges: [] },
        { nom: { fr: "La Chèvre chaud", en: "Warm goat cheese" }, desc: { fr: "Salade verte, chèvre rôti, tomates, croûtons, noix", en: "Green salad, roasted goat cheese, tomatoes, croutons, walnuts" }, prix: "17 €", allergenes: [], badges: [] },
        { nom: { fr: "La Niçoise", en: "Niçoise" }, desc: { fr: "Thon, tomates, œuf, pommes de terre, olives noires, oignon", en: "Green salad, tuna, tomatoes, egg, potatoes, black olives, onion" }, prix: "17 €", allergenes: [], badges: [] }
      ]},
      { titre: "planchas", en: "Sharing boards", note: { fr: "À partager", en: "To share" }, plats: [
        { nom: { fr: "Plancha de charcuterie", en: "Charcuterie board" }, desc: { fr: "Jambon cru, saucisson sec", en: "Cured ham, dry sausage" }, prix: "24 €", allergenes: [], badges: [] },
        { nom: { fr: "Plancha de fromages", en: "Cheese board" }, desc: { fr: "Bleu d'Auvergne, reblochon, chèvre, emmental", en: "Auvergne blue cheese, reblochon, goat cheese, emmental" }, prix: "24 €", allergenes: [], badges: [] },
        { nom: { fr: "Plancha mixte", en: "Mixed board" }, desc: { fr: "Fromages et charcuterie", en: "Cheese and charcuterie" }, prix: "30 €", allergenes: [], badges: [] }
      ]},
      { titre: "specialites", en: "Specialities", plats: [
        { nom: { fr: "Tartiflette", en: "Tartiflette" }, prix: "18 €", allergenes: [], badges: [] },
        { nom: { fr: "La Raclette", en: "Raclette" }, desc: { fr: "Minimum deux personnes", en: "Minimum two people" }, variantes: [
            { fr: "Simple", en: "Plain", prix: "28 € / pers." },
            { fr: "Avec charcuterie", en: "With charcuterie", prix: "30 € / pers." } ], allergenes: [], badges: [] },
        { nom: { fr: "La Fondue", en: "Fondue" }, desc: { fr: "Minimum deux personnes", en: "Minimum two people" }, variantes: [
            { fr: "Simple", en: "Plain", prix: "28 € / pers." },
            { fr: "Avec charcuterie", en: "With charcuterie", prix: "30 € / pers." } ], allergenes: [], badges: [] }
      ]},
      { titre: "viandes", en: "Meat", plats: [
        { nom: { fr: "Filet de bœuf Chateaubriand 150 g", en: "Chateaubriand beef fillet 150 g" }, desc: { fr: "Filet de bœuf, foie gras, pain de campagne", en: "Beef fillet, foie gras, country bread" }, prix: "35 €", allergenes: [], badges: [] },
        { nom: { fr: "Entrecôte grillée 180 g", en: "Grilled rib steak 180 g" }, desc: { fr: "Frites maison, sauce au poivre ou au roquefort", en: "Homemade fries, pepper or Roquefort sauce" }, prix: "29 €", allergenes: [], badges: [] },
        { nom: { fr: "Tartare de bœuf, cœur de rumsteck", en: "Beef tartare, heart of rump" }, desc: { fr: "Tartare de rumsteck 200 g, frites maison", en: "200 g rump steak tartare, homemade fries" }, prix: "25 €", allergenes: [], badges: [] },
        { nom: { fr: "Cuisse de canard confite", en: "Duck leg confit" }, desc: { fr: "Pommes sautées, ail, persil", en: "Sautéed potatoes, garlic, parsley" }, prix: "24 €", allergenes: [], badges: [] },
        { nom: { fr: "Aiguillettes de poulet", en: "Chicken strips" }, desc: { fr: "Sauce aux trois poivres, frites maison", en: "Three-pepper sauce and homemade fries" }, prix: "20 €", allergenes: [], badges: [] }
      ], infos: [
        { titre: { fr: "Accompagnements", en: "Sides" }, texte: { fr: "Galette de pommes de terre, pomme au four, riz, printanière de légumes", en: "Potato cake, baked potato, rice, spring vegetables" } },
        { titre: { fr: "Sauces", en: "Sauces" }, texte: { fr: "Poivre, roquefort, normande", en: "Pepper, Roquefort, Normandy cream" } }
      ]},
      { titre: "poissons", en: "Fish", plats: [
        { nom: { fr: "Risotto aux crevettes", en: "Shrimp risotto" }, desc: { fr: "Risotto, crevettes, parmesan", en: "Risotto, shrimp, parmesan" }, prix: "23 €", allergenes: [], badges: [] },
        { nom: { fr: "Pavé de saumon au beurre citronné", en: "Salmon steak, lemon butter" }, desc: { fr: "Beurre citronné, tagliatelles", en: "Lemon butter, tagliatelle" }, prix: "25 €", allergenes: [], badges: [] },
        { nom: { fr: "Dos de cabillaud", en: "Cod loin" }, desc: { fr: "Écrasé de pommes de terre", en: "Crushed potatoes" }, prix: "28 €", allergenes: [], badges: [] }
      ]},
      { titre: "pates", en: "Pasta", plats: [
        { nom: { fr: "Penne all'arrabbiata", en: "Penne all'arrabbiata" }, desc: { fr: "Penne, burrata, basilic, sauce tomate", en: "Penne, burrata, basil, tomato sauce" }, prix: "17 €", allergenes: [], badges: [] },
        { nom: { fr: "Risotto aux champignons", en: "Mushroom risotto" }, desc: { fr: "Champignons de Paris et forestiers", en: "Button and wild mushrooms" }, prix: "17 €", allergenes: [], badges: [] },
        { nom: { fr: "La Carbonara", en: "Carbonara" }, desc: { fr: "Tagliatelles fraîches, lardons, oignons, crème", en: "Fresh tagliatelle, bacon, onions and cream" }, prix: "17 €", allergenes: [], badges: [] },
        { nom: { fr: "La Bolognaise", en: "Bolognese" }, desc: { fr: "Spaghetti bolognaise et son parmesan", en: "Spaghetti bolognese with parmesan cheese" }, prix: "18 €", allergenes: [], badges: [] },
        { nom: { fr: "Le Saumon", en: "Salmon tagliatelle" }, desc: { fr: "Tagliatelles fraîches à la crème et au saumon", en: "Fresh tagliatelle with cream and salmon" }, prix: "19 €", allergenes: [], badges: [] }
      ]},
      { titre: "burgers", en: "Burgers", note: { fr: "Servis avec frites maison", en: "Served with homemade fries" }, plats: [
        { nom: { fr: "Tomme de Savoie", en: "Tomme de Savoie" }, desc: { fr: "Burger à la tomme de Savoie", en: "Tomme de Savoie burger" }, prix: "22 €", allergenes: [], badges: [] },
        { nom: { fr: "La Raclette", en: "Raclette" }, desc: { fr: "Burger à la sauce raclette", en: "Burger with raclette sauce" }, prix: "21 €", allergenes: [], badges: [] },
        { nom: { fr: "Le Cheddar", en: "Cheddar" }, desc: { fr: "Burger au cheddar", en: "Cheddar burger" }, prix: "19 €", allergenes: [], badges: [] }
      ]},
      { titre: "enfants", en: "Children's menu", note: { fr: "Jus ou sirop, un plat, une boule de glace ou une mousse au chocolat", en: "Juice or syrup, one dish, a scoop of ice cream or chocolate mousse" }, plats: [
        { nom: { fr: "Le Petit Poulet", en: "Little chicken" }, desc: { fr: "Nuggets de poulet", en: "Chicken nuggets" }, prix: "15 €", allergenes: [], badges: [] },
        { nom: { fr: "Le Petit Steak", en: "Little steak" }, desc: { fr: "Steak haché", en: "Chopped steak" }, prix: "15 €", allergenes: [], badges: [] },
        { nom: { fr: "Le Petit Jambon", en: "Little ham" }, desc: { fr: "Jambon blanc", en: "White ham" }, prix: "13 €", allergenes: [], badges: [] }
      ]}
    ]},

    /* ------------------------------------------------------------ DESSERTS */
    { id: "desserts", fr: "Desserts", en: "Desserts", sections: [
      { titre: "desserts", en: "Desserts", plats: [
        { nom: { fr: "Tiramisu", en: "Tiramisu" }, desc: { fr: "Classique, chocolat ou caramel", en: "Classic, chocolate or caramel" }, prix: "8 €", allergenes: [], badges: [] },
        { nom: { fr: "Crème brûlée", en: "Crème brûlée" }, prix: "8 €", allergenes: [], badges: [] },
        { nom: { fr: "Panna cotta aux fruits rouges", en: "Red berry panna cotta" }, prix: "8 €", allergenes: [], badges: [] }
      ]},
      { titre: "crepes", en: "Crêpes", plats: [
        { nom: { fr: "Nature", en: "Plain" }, prix: "5,50 €", allergenes: [], badges: [] },
        { nom: { fr: "Sucre", en: "Sugar" }, prix: "6 €", allergenes: [], badges: [] },
        { nom: { fr: "Nutella", en: "Nutella" }, prix: "6,50 €", allergenes: [], badges: [] },
        { nom: { fr: "Coulis de fraise", en: "Strawberry coulis" }, prix: "6,50 €", allergenes: [], badges: [] },
        { nom: { fr: "Miel", en: "Honey" }, prix: "6,50 €", allergenes: [], badges: [] },
        { nom: { fr: "Caramel beurre salé", en: "Salted butter caramel" }, prix: "6,50 €", allergenes: [], badges: [] }
      ], supplements: [
        { fr: "Supplément chantilly", en: "Extra whipped cream", prix: "+ 0,50 €" },
        { fr: "Supplément boule de glace", en: "Extra scoop of ice cream", prix: "+ 1 €" }
      ]},
      { titre: "glaces", en: "Ice cream", plats: [
        { nom: { fr: "Une boule", en: "One scoop" }, prix: "2,50 €", allergenes: [], badges: [] },
        { nom: { fr: "Deux boules", en: "Two scoops" }, prix: "4 €", allergenes: [], badges: [] },
        { nom: { fr: "Trois boules", en: "Three scoops" }, prix: "6 €", allergenes: [], badges: [] },
        { nom: { fr: "Chantilly", en: "Whipped cream" }, prix: "0,50 €", allergenes: [], badges: [] }
      ], infos: [
        { titre: { fr: "Crèmes glacées", en: "Ice creams" }, texte: { fr: "Chocolat, vanille, café, caramel fleur de sel", en: "Chocolate, vanilla, coffee, salted caramel" } },
        { titre: { fr: "Sorbets", en: "Sorbets" }, texte: { fr: "Fraise, framboise, citron", en: "Strawberry, raspberry, lemon" } }
      ]}
    ]},

    /* ------------------------------------------------------------ BOISSONS */
    { id: "boissons", fr: "Boissons", en: "Drinks", sections: [
      { titre: "cocktails", en: "Cocktails", plats: [
        { nom: { fr: "Aperol Spritz", en: "Aperol Spritz" }, prix: "12 €" },
        { nom: { fr: "Campari Spritz", en: "Campari Spritz" }, prix: "12 €" },
        { nom: { fr: "Hugo Spritz", en: "Hugo Spritz" }, prix: "12 €" },
        { nom: { fr: "Génépi Spritz", en: "Génépi Spritz" }, prix: "12 €" },
        { nom: { fr: "Mojito", en: "Mojito" }, prix: "12 €" },
        { nom: { fr: "Moscow Mule", en: "Moscow Mule" }, prix: "12 €" },
        { nom: { fr: "Sex on the Beach", en: "Sex on the Beach" }, prix: "12 €" },
        { nom: { fr: "Cuba Libre", en: "Cuba Libre" }, prix: "12 €" }
      ]},
      { titre: "mocktails", en: "Mocktails", note: { fr: "Sans alcool", en: "Alcohol free" }, plats: [
        { nom: { fr: "Virgin Mojito", en: "Virgin Mojito" }, prix: "10 €" },
        { nom: { fr: "Cordino Spritz", en: "Cordino Spritz" }, prix: "10 €" },
        { nom: { fr: "Paradise", en: "Paradise" }, prix: "10 €" }
      ]},
      { titre: "bieres", en: "Beers", plats: [
        { nom: { fr: "Affligem · IPA · Leffe · Heineken", en: "Affligem · IPA · Leffe · Heineken" }, prix: "5 €" },
        { nom: { fr: "Panaché", en: "Shandy" }, prix: "5 €" },
        { nom: { fr: "Monaco", en: "Monaco" }, prix: "5 €" },
        { nom: { fr: "Bières sans alcool", en: "Alcohol-free beers" }, prix: "5 €" },
        { nom: { fr: "Desperados · Corona", en: "Desperados · Corona" }, prix: "7 €" },
        { nom: { fr: "Blanche · Rouge · Rousse", en: "White · Red · Amber" }, prix: "7 €" },
        { nom: { fr: "Cidre", en: "Cider" }, prix: "7 €" }
      ]},
      { titre: "bulles", en: "Sparkling", colonne: { fr: "Bouteille 75 cl", en: "Bottle 75 cl" }, plats: [
        { nom: { fr: "Pol Roger, Champagne", en: "Pol Roger, Champagne" }, prix: "90 €" },
        { nom: { fr: "Lallier R.019 / R.020, Champagne", en: "Lallier R.019 / R.020, Champagne" }, prix: "90 €" },
        { nom: { fr: "Riccadonna Extra-Dry Prosecco", en: "Riccadonna Extra-Dry Prosecco" }, verre: "25 cl  8 €", prix: "45 €" }
      ]},
      { titre: "blancs", en: "White wines", colonne: { fr: "Bouteille 75 cl", en: "Bottle 75 cl" }, plats: [
        { nom: { fr: "Esprit de Barville, Côtes-du-Rhône", en: "Esprit de Barville, Côtes-du-Rhône" }, verre: "12 cl  6 € · 25 cl  13 € · 50 cl  20 €", prix: "35 €" },
        { nom: { fr: "Entre Lac et Sommet, Vin de Savoie", en: "Entre Lac et Sommet, Vin de Savoie" }, prix: "35 €" },
        { nom: { fr: "Chardonnay moelleux", en: "Sweet Chardonnay" }, prix: "35 €" },
        { nom: { fr: "Chardonnay", en: "Chardonnay" }, prix: "35 €" }
      ]},
      { titre: "roses", en: "Rosé wines", colonne: { fr: "Bouteille 75 cl", en: "Bottle 75 cl" }, plats: [
        { nom: { fr: "Mouton Cadet", en: "Mouton Cadet" }, verre: "12 cl  5,50 € · 25 cl  11 € · 50 cl  19 €", prix: "32 €" },
        { nom: { fr: "La Bélière", en: "La Bélière" }, prix: "40 €" }
      ]},
      { titre: "rouges", en: "Red wines", colonne: { fr: "Bouteille 75 cl", en: "Bottle 75 cl" }, plats: [
        { nom: { fr: "Baron Nathaniel, Pauillac", en: "Baron Nathaniel, Pauillac" }, verre: "Magnum 150 cl  90 €", prix: "50 €" },
        { nom: { fr: "Montagne Saint-Émilion", en: "Montagne Saint-Émilion" }, prix: "35 €" },
        { nom: { fr: "La Closerie de Montagne", en: "La Closerie de Montagne" }, prix: "35 €" },
        { nom: { fr: "Château le Vieux Roudey", en: "Château le Vieux Roudey" }, prix: "32 €" },
        { nom: { fr: "Côtes de Bourg", en: "Côtes de Bourg" }, prix: "27 €" },
        { nom: { fr: "Blason de Gardegan", en: "Blason de Gardegan" }, prix: "32 €" },
        { nom: { fr: "Les Chais Saint-André", en: "Les Chais Saint-André" }, prix: "32 €" },
        { nom: { fr: "Esprit Côtes-du-Rhône, AOC", en: "Esprit Côtes-du-Rhône, AOC" }, verre: "12 cl  6 € · 25 cl  13 € · 50 cl  20 €", prix: "35 €" },
        { nom: { fr: "Montepulciano d'Abruzzo, DOC", en: "Montepulciano d'Abruzzo, DOC" }, prix: "40 €" }
      ]},
      { titre: "softs", en: "Soft drinks", plats: [
        { nom: { fr: "Sirop à l'eau", en: "Syrup with water" }, prix: "3 €" },
        { nom: { fr: "Diabolo", en: "Diabolo" }, prix: "5 €" },
        { nom: { fr: "Coca-Cola · Zéro · Cherry", en: "Coca-Cola · Zero · Cherry" }, prix: "4,50 €" },
        { nom: { fr: "Fuze Tea", en: "Fuze Tea" }, prix: "4,50 €" },
        { nom: { fr: "Fanta", en: "Fanta" }, prix: "4,50 €" },
        { nom: { fr: "Sprite", en: "Sprite" }, prix: "4,50 €" },
        { nom: { fr: "Schweppes", en: "Schweppes" }, prix: "4,50 €" },
        { nom: { fr: "Perrier", en: "Perrier" }, prix: "4,50 €" },
        { nom: { fr: "Eau minérale plate ou gazeuse", en: "Still or sparkling mineral water" }, prix: "4,50 €" },
        { nom: { fr: "Jus de fruits", en: "Fruit juice" }, desc: { fr: "Orange, pomme, fraise, ananas, cranberry, tomate", en: "Orange, apple, strawberry, pineapple, cranberry, tomato" }, prix: "4,50 €" }
      ]},
      { titre: "chaudes", en: "Hot drinks", plats: [
        { nom: { fr: "Espresso", en: "Espresso" }, prix: "2,20 €" },
        { nom: { fr: "Allongé", en: "Long black" }, prix: "2,30 €" },
        { nom: { fr: "Noisette", en: "Macchiato" }, prix: "2,40 €" },
        { nom: { fr: "Double espresso", en: "Double espresso" }, prix: "4,40 €" },
        { nom: { fr: "Café crème", en: "Café crème" }, prix: "4,50 €" },
        { nom: { fr: "Cappuccino", en: "Cappuccino" }, prix: "5,50 €" },
        { nom: { fr: "Thé & infusion Dammann", en: "Dammann tea & herbal tea" }, prix: "5 €" },
        { nom: { fr: "Chocolat chaud", en: "Hot chocolate" }, prix: "5,50 €" },
        { nom: { fr: "Chocolat viennois", en: "Viennese hot chocolate" }, prix: "6 €" },
        { nom: { fr: "Chocolat alcoolisé", en: "Spiked hot chocolate" }, prix: "8 €" },
        { nom: { fr: "Vin chaud", en: "Mulled wine" }, prix: "6 €" },
        { nom: { fr: "Irish French Coffee", en: "Irish French Coffee" }, prix: "12 €" },
        { nom: { fr: "Italian Irish Coffee", en: "Italian Irish Coffee" }, prix: "12 €" }
      ]}
    ]}
  ],

  /* Pied de page — À FAIRE CONFIRMER PAR LE RESTAURANT */
  footer: {
    fr: "Prix nets, service compris. Liste des allergènes disponible sur demande auprès de notre équipe.",
    en: "Prices include tax and service. Allergen information is available from our team on request."
  },

  /* Noms affichés des allergènes (14 allergènes réglementaires) */
  listeAllergenes: {
    gluten: { fr: "Gluten", en: "Gluten" }, crustaces: { fr: "Crustacés", en: "Crustaceans" },
    oeufs: { fr: "Œufs", en: "Eggs" }, poisson: { fr: "Poisson", en: "Fish" },
    arachides: { fr: "Arachides", en: "Peanuts" }, soja: { fr: "Soja", en: "Soy" },
    lait: { fr: "Lait", en: "Milk" }, fruitsacoque: { fr: "Fruits à coque", en: "Tree nuts" },
    celeri: { fr: "Céleri", en: "Celery" }, moutarde: { fr: "Moutarde", en: "Mustard" },
    sesame: { fr: "Sésame", en: "Sesame" }, sulfites: { fr: "Sulfites", en: "Sulphites" },
    lupin: { fr: "Lupin", en: "Lupin" }, mollusques: { fr: "Mollusques", en: "Molluscs" }
  },
  listeBadges: {
    signature: { fr: "Signature", en: "Signature" },
    vegetarien: { fr: "Végétarien", en: "Vegetarian" },
    sansgluten: { fr: "Sans gluten", en: "Gluten free" }
  }
};
