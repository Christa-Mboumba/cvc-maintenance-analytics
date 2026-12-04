let
    Source = Odbc.Query("dsn=EnergyPortfolio03", "SELECT * FROM reporting")
in
    Source
