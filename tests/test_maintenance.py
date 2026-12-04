import csv,sqlite3,unittest
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
class MaintenanceTests(unittest.TestCase):
    def test_sql_totals(self):
        with sqlite3.connect(":memory:") as db:
            db.executescript((ROOT/"schema.sql").read_text(encoding="utf-8"))
            with (ROOT/"data.csv").open(encoding="utf-8",newline="") as f:
                reader=csv.DictReader(f); cols=reader.fieldnames
                db.executemany("INSERT INTO activite ("+",".join(cols)+") VALUES ("+",".join("?" for _ in cols)+")",[[r[c] for c in cols] for r in reader])
            self.assertEqual(db.execute("SELECT COUNT(*) FROM reporting").fetchone()[0],216)
            values=db.execute("SELECT SUM(capex_eur),SUM(opex_eur),SUM(economie_eur),SUM(co2_t),SUM(co2_evite_t),SUM(heures_arret),SUM(interventions) FROM reporting").fetchone()
            for a,b in zip(values,(363779,892192.975,35203.165,397.160042,31.343852,3054,984)):
                self.assertAlmostEqual(a,b,places=5)
