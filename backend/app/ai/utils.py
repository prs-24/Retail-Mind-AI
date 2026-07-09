import pandas as pd


def load_sales_data(path="datasets/sales.csv"):
    """
    Load sales dataset.
    """

    df = pd.read_csv(path)

    df["date"] = pd.to_datetime(df["date"])

    return df


def get_product_sales(df, product_id):
    """
    Filter dataset for a single product.
    """

    product_df = df[df["product_id"] == product_id].copy()

    product_df = product_df.rename(
        columns={
            "date": "ds",
            "sales": "y"
        }
    )

    return product_df[["ds", "y"]]