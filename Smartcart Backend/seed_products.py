import json

from app import app
from models import db, Product

with app.app_context():

    # Purane products delete kar do
    Product.query.delete()

    with open("products.json", "r", encoding="utf-8") as f:
        products = json.load(f)

    for p in products:

        product = Product(
            id=p["id"],
            name=p["name"],
            brand=p.get("brand"),
            category=p.get("category"),
            description=p.get("description"),
            original_price=p.get("originalPrice"),
            discount_price=p.get("discountPrice"),
            discount_percentage=p.get("discountPercentage"),
            rating=p.get("rating"),
            reviews_count=p.get("reviewsCount"),
            stock=p.get("stock"),
            seller_name=p.get("sellerName"),
            image=p["images"][0] if p.get("images") else "",
            is_best_seller=p.get("isBestSeller", False),
            is_trending=p.get("isTrending", False),
            is_free_delivery=p.get("isFreeDelivery", False),
            is_low_stock=p.get("isLowStock", False)
        )

        db.session.add(product)

    db.session.commit()

    print(f"{len(products)} Products Imported Successfully.")