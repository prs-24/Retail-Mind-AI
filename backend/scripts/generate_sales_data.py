import pandas as pd
import numpy as np
from datetime import datetime

np.random.seed(42)

products = list(range(1, 21))  # Product IDs 1-20

dates = pd.date_range(
    start="2025-01-01",
    end="2026-06-30",
    freq="D"
)

rows = []

for product in products:
    base = np.random.randint(20, 80)

    for date in dates:

        # Weekly seasonality
        weekday = date.weekday()
        weekly = 12 if weekday in [5, 6] else 0

        # Monthly trend
        trend = (date - dates[0]).days * 0.03

        # Noise
        noise = np.random.normal(0, 5)

        sales = max(
            0,
            int(base + weekly + trend + noise)
        )

        rows.append(
            {
                "date": date.strftime("%Y-%m-%d"),
                "product_id": product,
                "sales": sales
            }
        )

df = pd.DataFrame(rows)

df.to_csv("datasets/sales.csv", index=False)

print(df.head())
print("\nDataset Created Successfully!")