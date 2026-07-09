from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity

from app.ai.data_loader import load_products


class RecommendationEngine:

    def __init__(self):
        self.df = load_products()

        self.df["features"] = (
            self.df["name"] + " " +
            self.df["category"]
        )

        self.vectorizer = TfidfVectorizer()

        self.matrix = self.vectorizer.fit_transform(
            self.df["features"]
        )

        self.similarity = cosine_similarity(self.matrix)

    def recommend(self, product_name, top_k=5):

        matches = self.df[
            self.df["name"].str.lower() ==
            product_name.lower()
        ]

        if matches.empty:
            return []

        idx = matches.index[0]

        scores = list(
            enumerate(self.similarity[idx])
        )

        scores = sorted(
            scores,
            key=lambda x: x[1],
            reverse=True
        )[1:top_k + 1]

        recommendations = []

        for i, score in scores:

            recommendations.append({
                "product": self.df.iloc[i]["name"],
                "category": self.df.iloc[i]["category"],
                "score": round(float(score), 3)
            })

        return recommendations