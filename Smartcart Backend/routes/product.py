from flask import Blueprint, jsonify, request
from models import Product

product = Blueprint("product", __name__)


# -----------------------------
# GET ALL PRODUCTS
# -----------------------------
@product.route("/products", methods=["GET"])
def get_products():

    category = request.args.get("category", "All")
    search = request.args.get("search", "").lower()
    sort = request.args.get("sort", "trending")
    min_price = float(request.args.get("minPrice", 0))
    max_price = float(request.args.get("maxPrice", 99999999))
    rating = float(request.args.get("rating", 0))

    products = Product.query.all()

    category_groups = {
        "Electronics": [
            "Mobiles",
            "Laptops",
            "Headphones",
            "Smart Watches",
            "Televisions",
            "Tablets"
        ],
        "Fashion": [
            "Men's Fashion",
            "Women's Fashion",
            "Shoes"
        ],
        "Home & Furniture": [
            "Furniture",
            "Home Decor"
        ],
        "Kitchen": [
            "Kitchen"
        ],
        "Groceries": [
            "Groceries"
        ],
        "Beauty": [
            "Beauty"
        ],
        "Books": [
            "Books"
        ],
        "Sports": [
            "Sports"
        ]
    }

    data = []

    for p in products:

        # Category Filter
        if category != "All":

            if category in category_groups:
                if p.category not in category_groups[category]:
                    continue
            else:
                if p.category != category:
                    continue

        # Search Filter
        if search:
            if search not in p.name.lower() and search not in p.brand.lower():
                continue

        # Price Filter
        if p.discount_price < min_price:
            continue

        if p.discount_price > max_price:
            continue

        # Rating Filter
        if p.rating < rating:
            continue

        data.append({
            "id": p.id,
            "name": p.name,
            "brand": p.brand,
            "category": p.category,
            "description": p.description,
            "originalPrice": p.original_price,
            "discountPrice": p.discount_price,
            "discountPercentage": p.discount_percentage,
            "rating": p.rating,
            "reviewsCount": p.reviews_count,
            "stock": p.stock,
            "deliveryDays": 2,
            "sellerName": p.seller_name,
            "images": [p.image],
            "isBestSeller": p.is_best_seller,
            "isTrending": p.is_trending,
            "isFreeDelivery": p.is_free_delivery,
            "isLowStock": p.is_low_stock
        })

    # Sorting
    if sort == "price-low":
        data.sort(key=lambda x: x["discountPrice"])

    elif sort == "price-high":
        data.sort(key=lambda x: x["discountPrice"], reverse=True)

    elif sort == "rating":
        data.sort(key=lambda x: x["rating"], reverse=True)

    return jsonify(data)


# -----------------------------
# GET SINGLE PRODUCT
# -----------------------------
@product.route("/products/<product_id>", methods=["GET"])
def get_product(product_id):

    p = Product.query.filter_by(id=product_id).first()

    if not p:
        return jsonify({"error": "Product not found"}), 404

    product_data = {
        "id": p.id,
        "name": p.name,
        "brand": p.brand,
        "category": p.category,
        "description": p.description,
        "originalPrice": p.original_price,
        "discountPrice": p.discount_price,
        "discountPercentage": p.discount_percentage,
        "rating": p.rating,
        "reviewsCount": p.reviews_count,
        "stock": p.stock,
        "deliveryDays": 2,
        "sellerName": p.seller_name,
        "images": [p.image],
        "isBestSeller": p.is_best_seller,
        "isTrending": p.is_trending,
        "isFreeDelivery": p.is_free_delivery,
        "isLowStock": p.is_low_stock,
        "reviews": [],
        "specifications": {
            "Brand": p.brand,
            "Category": p.category
        }
    }

    similar_products = Product.query.filter(
        Product.category == p.category,
        Product.id != p.id
    ).limit(4).all()

    similar = []

    for s in similar_products:
        similar.append({
            "id": s.id,
            "name": s.name,
            "brand": s.brand,
            "category": s.category,
            "description": s.description,
            "originalPrice": s.original_price,
            "discountPrice": s.discount_price,
            "discountPercentage": s.discount_percentage,
            "rating": s.rating,
            "reviewsCount": s.reviews_count,
            "stock": s.stock,
            "deliveryDays": 2,
            "sellerName": s.seller_name,
            "images": [s.image],
            "isBestSeller": s.is_best_seller,
            "isTrending": s.is_trending,
            "isFreeDelivery": s.is_free_delivery,
            "isLowStock": s.is_low_stock
        })

    return jsonify({
        "product": product_data,
        "similar": similar
    })


# -----------------------------
# SUBMIT REVIEW
# -----------------------------
@product.route("/products/<product_id>/reviews", methods=["POST"])
def submit_review(product_id):

    product_response = get_product(product_id).get_json()

    return jsonify({
        "success": True,
        "message": "Review submitted successfully.",
        "product": product_response["product"]
    })