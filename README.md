# CVC Control — GMAO & performance énergétique

**Christa Mboumba Kondo · Gestion technique des bâtiments**

[Ouvrir l'application](https://christa-mboumba.github.io/cvc-maintenance-analytics/)

Outil indépendant de gestion de maintenance assistée par ordinateur, orienté patrimoine CVC tertiaire. Le registre démarre vide : aucune donnée de démonstration ni valeur de performance présupposée.

## Fonctions

- Registre des sites et équipements, localisation, criticité et état.
- Ordres de travail correctifs, préventifs et amélioratifs : priorité, affectation, échéance, statut, bilan, temps de réparation et coûts.
- Plans de maintenance périodique avec génération d'interventions et report de prochaine échéance.
- Relevés de fonctionnement et d'énergie, suivi des budgets OPEX/CAPEX.
- Tableau de bord filtrable par site et année et indicateurs calculés à partir des données saisies.
- Rapport imprimable/PDF, classeur Excel (.xlsx), CSV des interventions et sauvegarde/restauration JSON.

## Démarrage

1. Créer un site, puis ses équipements.
2. Enregistrer les interventions et les plans préventifs.
3. Renseigner les relevés de fonctionnement et les budgets.
4. Consulter le tableau de bord, clôturer les interventions et exporter les résultats.

## Méthodologie et traçabilité

Les données techniques sont renseignées par l'utilisateur à partir des fiches constructeur, registres de maintenance, relevés et factures. Aucun coefficient constructeur ni consommation type n'est imposé.

- MTTR : durée cumulée de réparation / pannes correctives clôturées.
- Disponibilité observée : heures de fonctionnement / heures planifiées.
- MTBF estimé : heures de fonctionnement / pannes clôturées couvertes par les périodes mesurées. Ce ratio n'est pas une mesure directe du temps entre deux pannes.
- Respect du préventif : ordres préventifs achevés dans les délais / ordres échus non annulés.
- COP observé : chaleur utile / électricité consommée (PAC, périodes renseignées).
- Dépenses : coûts réels renseignés des interventions clôturées, OPEX/CAPEX distincts.

Les indicateurs impossibles à calculer sont affichés comme non disponibles. Les données saisies doivent être contrôlées avant exploitation.

## Architecture et limites

Application statique HTML/CSS/JavaScript sans dépendance d'exécution ni serveur. Stockage local dans le navigateur, sauvegarde JSON exportable. Il n'y a pas de comptes, de synchronisation multiutilisateur, de connexion automatique à la GTB, ni de diagnostic prédictif. Une sauvegarde régulière est indispensable.

Tests du moteur et de l'export : `node --test test-gmao.cjs`.

Le projet antérieur d'analyse CVC (scripts et données de démonstration) reste conservé pour l'historique ; il n'alimente pas la GMAO.
