import os
import joblib

from prophet import Prophet

from app.ai.utils import (
    load_sales_data,
    get_product_sales
)

MODEL_DIR = "models/prophet"

os.makedirs(MODEL_DIR, exist_ok=True)


def train_all_models():

    df = load_sales_data()

    product_ids = sorted(df["product_id"].unique())

    print(f"\nTraining {len(product_ids)} models...\n")

    for product in product_ids:

        product_df = get_product_sales(df, product)

        model = Prophet(
            yearly_seasonality=True,
            weekly_seasonality=True,
            daily_seasonality=False
        )

        model.fit(product_df)

        filename = os.path.join(
            MODEL_DIR,
            f"product_{product}.pkl"
        )

        joblib.dump(model, filename)

        print(f"✓ Product {product} trained")

    print("\nAll models saved successfully.")


if __name__ == "__main__":
    train_all_models()