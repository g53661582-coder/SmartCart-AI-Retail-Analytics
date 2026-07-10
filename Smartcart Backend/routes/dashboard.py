from flask import Blueprint, jsonify
from sqlalchemy import func

from models import db, User, Product

dashboard = Blueprint("dashboard", __name__)


@dashboard.route("/dashboard/overview", methods=["GET"])
def dashboard_overview():
    total_products = Product.query.count()
    total_users = User.query.count()

    # Order model baad me add karenge.
    total_orders = 0
    total_revenue = 0

    low_stock = Product.query.filter(Product.stock <= 10).count()

    categories = (
        db.session.query(
            Product.category,
            func.count(Product.id)
        )
        .group_by(Product.category)
        .all()
    )

    category_data = [
        {
            "category": c[0],
            "count": c[1]
        }
        for c in categories
    ]

    return jsonify({
        "success": True,
        "overview": {
            "totalProducts": total_products,
            "totalUsers": total_users,
            "totalOrders": total_orders,
            "totalRevenue": total_revenue,
            "lowStockProducts": low_stock
        },
        "categoryData": category_data
    })