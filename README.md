# Les Caprices de 1800 — Carte interactive

Page web légère (≈ 80 Ko compressée), sans framework. Ouverte par le QR code `qr/QR carte interactive.svg`.

## Modifier un plat ou un prix

Tout le contenu est dans **`carte.js`**. Rien d'autre à toucher.

1. Ouvrir `carte.js` avec un éditeur de texte (Bloc-notes, VS Code…).
2. Chercher le plat (Ctrl + F), par exemple `Saumon fumé`.
3. Changer le texte entre guillemets. Exemple :
   ```js
   { nom: { fr: "Saumon fumé", en: "Smoked salmon" }, desc: { fr: "...", en: "..." }, prix: "12 €", allergenes: [], badges: [] },
   ```
   - `prix: "12 €"` → `prix: "13 €"`
   - Garder les guillemets, les virgules et les accolades.
4. **Ajouter un plat** : copier une ligne entière `{ nom: ... },` et la coller juste en dessous, puis modifier.
5. **Supprimer un plat** : effacer sa ligne entière.
6. **Allergènes** : `allergenes: ["gluten", "lait", "oeufs"]`
   Codes possibles : gluten, crustaces, oeufs, poisson, arachides, soja, lait, fruitsacoque, celeri, moutarde, sesame, sulfites, lupin, mollusques.
   Liste vide `[]` → le client voit « renseignez-vous auprès de notre équipe ».
7. **Badges** : `badges: ["signature"]` — possibles : signature, vegetarien, sansgluten.
8. Le pied de page (prix nets, service…) est en bas du fichier, rubrique `footer`.

Puis remettre le fichier en ligne (voir ci-dessous). Le QR code ne change jamais.

## Mettre en ligne

Les fichiers à publier : `index.html`, `carte.js`, `assets/`.

- **GitHub Pages** (actuel) : adresse https://lescapricesde1800.github.io/ — remplacer `carte.js` dans le dépôt github.com/LesCapricesde1800/lescapricesde1800.github.io (bouton « Add file → Upload files » sur github.com), la page se met à jour en 1 minute.
- **Netlify** : app.netlify.com/drop → glisser le dossier `caprices-carte`.

## Changer le design (rare)

Le design est dans `src/index.src.html`. Après modification : `python src/build.py` régénère `index.html`.
Logo, sceau, cadre et filet sont extraits en vectoriel du fichier original `MENU - Les Caprices De 1800.ai`.
Les titres en Edwardian Script sont vectorisés (licence de police non web) ; le texte est en Georgia (Gelasio sur Android).
