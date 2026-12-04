# Performance avancée — CVC

Données complémentaires fictives par site/mois. Chaque ligne représente un équipement représentatif ; hypothèse de fonctionnement 12 h/jour, arrêts non chevauchants inclus dans cette fenêtre. Pannes simulées = sous-ensemble des interventions ; durée de réparation = part fictive des arrêts. Le préventif planifié/réalisé est une population distincte ; pas de rapprochement intervention par intervention.

| KPI | Calcul |
|---|---|
| Disponibilité | Σ (heures planifiées − arrêts) / Σ heures planifiées |
| MTTR | Σ heures de réparation / Σ pannes |
| MTBF estimé | Σ heures de marche / Σ pannes (hypothèse d'exposition homogène, pas un calcul des intervalles réels) |
| Respect du préventif | Σ interventions préventives réalisées à échéance / Σ prévues |
| COP agrégé | Σ chaleur utile / Σ énergie électrique PAC, seulement lignes PAC électriques |

Le COP n'est ni instantané ni un SCOP certifié. Aucun KPI ne constitue un diagnostic de panne. Plan d'action fictif distinct, avancement, responsable, échéance, dépenses, économies et carbone visés/constatés, export CSV ; modifications stockées localement. Pas de GMAO serveur.

python build.py enrichit energy.sqlite avec performance_extra et action_plan et génère data/performance_reporting.csv et data/action_plan.csv. Importer ces deux tables dans Power BI ; le PBIP initial n'est pas modifié.

```dax
Disponibilite = DIVIDE(SUM(Performance[operating_h]),SUM(Performance[scheduled_h]))
MTTR = DIVIDE(SUM(Performance[repair_h]),SUM(Performance[failures]))
MTBF estime = DIVIDE(SUM(Performance[operating_h]),SUM(Performance[failures]))
Preventif a echeance = DIVIDE(SUM(Performance[preventive_on_time]),SUM(Performance[preventive_due]))
COP agrege = DIVIDE(SUM(Performance[heat_output_kwh]),SUM(Performance[pac_input_kwh]))
```
