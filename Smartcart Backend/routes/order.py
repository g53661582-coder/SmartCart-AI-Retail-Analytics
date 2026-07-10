from flask import Blueprint, request, jsonify

order = Blueprint("order", __name__)

# Dummy order storage (abhi ke liye)
orders = []


@order.route("/orders", methods=["GET"])
def get_orders():
    return jsonify({
        "success": True,
        "orders": orders
    })


@order.route("/orders", methods=["POST"])
def create_order():

    data = request.get_json()

    orders.append(data)

    return jsonify({
        "success": True,
        "message": "Order placed successfully",
        "order": data
    })