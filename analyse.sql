-- Vue agrégée, utilisable par Power BI ou SQLite.
SELECT site, SUM(capex_eur) AS capex, SUM(opex_eur) AS opex, SUM(opex_eur-budget_opex_eur) AS ecart_budget, SUM(co2_t) AS emissions_t, SUM(co2_evite_t) AS evitees_t FROM reporting GROUP BY site ORDER BY opex DESC;

-- Analyse de maintenance par site et équipement
SELECT site,action,SUM(heures_arret) AS heures_arret,SUM(interventions) AS interventions,SUM(opex_eur) AS cout_total,SUM(co2_t) AS emissions_t,CASE WHEN SUM(interventions)>0 THEN 1.0*SUM(heures_arret)/SUM(interventions) END AS heures_arret_par_intervention FROM reporting GROUP BY site,action ORDER BY heures_arret DESC;
