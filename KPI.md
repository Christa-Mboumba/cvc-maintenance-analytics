# KPI maintenance et énergie

Grain site/mois. Cibles pédagogiques : arrêt moyen ≤ 12 h/site/mois ; interventions ≤ 4/site/mois ; réduction énergétique et carbone ≥ 5 % ; écart OPEX ≤ 0 %. Cibles ajustables. Les interventions incluent des interventions non assimilables à des pannes ; un dépassement ne prouve pas une défaillance.

| KPI | Calcul |
|---|---|
| Arrêt moyen par site/mois | Σ heures d'arrêt / nombre de lignes |
| Interventions par site/mois | Σ interventions / nombre de lignes |
| Réduction énergétique | (Σ kWh référence − Σ kWh réel) / Σ kWh référence |
| Réduction carbone | Σ CO₂e évité / Σ CO₂e référence |
| Écart OPEX | (Σ OPEX − Σ budget) / Σ budget |

Les écarts sont exprimés en points pour les pourcentages. La variation mensuelle des arrêts est affichée uniquement pour deux mois consécutifs de même périmètre de sites. Pas de disponibilité, MTBF, MTTR ou taux de maintenance préventive : il manque des données de fonctionnement, de panne, de réparation et de type d'intervention.

Mesures à ajouter dans Power BI (pas encore intégrées aux visuels PBIP) :

```dax
Arret par site mois = DIVIDE(SUM(Reporting[heures_arret]),COUNTROWS(Reporting))
Interventions par site mois = DIVIDE(SUM(Reporting[interventions]),COUNTROWS(Reporting))
Reduction energie pct = DIVIDE(SUM(Reporting[kwh_reference])-SUM(Reporting[kwh_reel]),SUM(Reporting[kwh_reference]))
Reduction carbone pct = DIVIDE(SUM(Reporting[co2_evite_t]),SUM(Reporting[co2_t])+SUM(Reporting[co2_evite_t]))
Ecart budget pct = DIVIDE(SUM(Reporting[opex_eur])-SUM(Reporting[budget_opex_eur]),SUM(Reporting[budget_opex_eur]))
```
