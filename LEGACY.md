# CVC Maintenance Analytics | Christa

**[▶ Ouvrir l’application interactive en ligne](https://christa-mboumba.github.io/cvc-maintenance-analytics/)**

Projet de portfolio assisté par IA : 18 sites fictifs, 12 mois (2026), 216 lignes site/mois, six familles techniques. Aucune donnée employeur.

## Application
Ouvrir index.html dans un navigateur moderne. Tableau de bord filtrable : CAPEX, OPEX, écart budgétaire, consommations et émissions. Module maintenance : arrêts mensuels, classement des sites, interventions, heures d’arrêt par intervention et export CSV. Application publiée sur GitHub Pages.

## Pipeline
Python 3.10+ : `python build.py` crée energy.sqlite, reporting.csv, query.pq, measures.dax et régénère powerbi/Portfolio.pbip. SQL : schema.sql, analyse.sql. Instantané de reporting fourni dans data/reporting.csv. Voir POWERBI.md et IA.md.

## Résultats de démonstration
CAPEX 363 779 EUR ; OPEX annuel 892 192,975 EUR ; budget 929 983,19 EUR ; 984 interventions ; 3 054 h d’arrêt ; émissions 397,160042 tCO2e ; écart à référence 31,343852 tCO2e ; économie énergétique valorisée 35 203,165 EUR.

## Hypothèses et limites
OPEX = énergie × tarif + charges hors énergie (pas exclusivement maintenance). CO2e = kWh × facteur / 1000. Facteurs gaz 0,227, électricité 0,055 kgCO2e/kWh illustratifs, non certifiés. Voir https://base-empreinte.ademe.fr/. Pas de correction climatique ni carbone des travaux. Les interventions ne sont pas assimilées aux pannes ; les heures d'arrêt par intervention ne sont ni MTTR ni MTBF. La disponibilité exige une durée planifiée et des arrêts non chevauchants ; ces données ne sont pas disponibles. Ce n'est pas une GMAO opérationnelle. Classement descriptif sans diagnostic de panne.

## Vérification
Les 216 lignes et les formules OPEX, économie et carbone ont été comparées à l'instantané web sans écart. Tests Python, rendu navigateur et Power BI Desktop non exécutés ici. Collecte publique API facultative non testée.

## Performance avancée et plan d'action
Voir [PERFORMANCE.md](PERFORMANCE.md) : disponibilité, MTTR, MTBF estimé, préventif, COP et suivi des actions, données complémentaires fictives.
