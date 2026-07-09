import pandas as pd

from app.database.database import SessionLocal
from app.models.product import Product


def seed_products():

    db = SessionLocal()

    df = pd.read_csv("datasets/products.csv")

    for _, row in df.iterrows():

        product = Product(
            name=row["name"],
            category=row["category"],
            price=float(row["price"]),
            stock=int(row["stock"]),
        )

        db.add(product)

    db.commit()

    db.close()

    print("✅ Products Imported Successfully")


if __name__ == "__main__":
    seed_products()