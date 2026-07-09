import pandas as pd
from sqlalchemy import text

from app.database.database import engine


def load_products():
    query = text("""
        SELECT
            id,
            name,
            category,
            price,
            stock
        FROM products
    """)

    with engine.connect() as conn:
        df = pd.read_sql(query, conn)

    return df