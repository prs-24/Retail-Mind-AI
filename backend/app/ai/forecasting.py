import os
import joblib

MODEL_DIR = "models/prophet"


def load_model(product_id):

    path = os.path.join(
        MODEL_DIR,
        f"product_{product_id}.pkl"
    )

    if not os.path.exists(path):
        raise FileNotFoundError(
            f"No trained model found for Product {product_id}"
        )

    return joblib.load(path)


def forecast(product_id, days=30):

    model = load_model(product_id)

    future = model.make_future_dataframe(periods=days)

    prediction = model.predict(future)

    result = prediction[["ds", "yhat"]].tail(days)

    result = result.rename(
        columns={
            "ds": "date",
            "yhat": "predicted_sales"
        }
    )

    result["predicted_sales"] = (
        result["predicted_sales"]
        .round()
        .astype(int)
    )

    result["date"] = (
        result["date"]
        .dt.strftime("%Y-%m-%d")
    )

    return result.to_dict(orient="records")