from flask import Blueprint, request, jsonify
from models import db, User

auth = Blueprint("auth", __name__)


# -----------------------------
# LOGIN
# -----------------------------
@auth.route("/login", methods=["POST"])
def login():

    data = request.get_json()

    email = data.get("email")
    password = data.get("password")
    role = data.get("role")

    if not email or not password:
        return jsonify({
            "error": "Email and Password are required"
        }), 400

    user = User.query.filter_by(email=email).first()

    if not user:
        return jsonify({
            "error": "User not found"
        }), 404

    if user.password != password:
        return jsonify({
            "error": "Invalid password"
        }), 401

    # Role validation
    if role and user.role != role:
        return jsonify({
            "error": f"This account is not a {role} account"
        }), 403

    return jsonify({
        "success": True,
        "token": "dummy-token",
        "user": {
            "id": user.id,
            "name": user.name,
            "email": user.email,
            "role": user.role,
            "address": user.address,
            "city": user.city,
            "state": user.state,
            "pincode": user.pincode,
            "phone": user.phone,
            "savedAddresses": [],
            "paymentMethods": []
        }
    })

# -----------------------------
# REGISTER
# -----------------------------
@auth.route("/auth/register", methods=["POST"])
def register():

    data = request.get_json()

    name = data.get("name")
    email = data.get("email")
    password = data.get("password")

    if not name or not email or not password:
        return jsonify({
            "error": "All fields are required"
        }), 400

    existing = User.query.filter_by(email=email).first()

    if existing:
        return jsonify({
            "error": "Email already exists"
        }), 400

    user = User(
        name=name,
        email=email,
        password=password,
        role="customer"
    )

    db.session.add(user)
    db.session.commit()

    return jsonify({
        "success": True,
        "token": "dummy-token",
        "user": {
            "id": user.id,
            "name": user.name,
            "email": user.email,
            "role": user.role,
            "savedAddresses": [],
            "paymentMethods": []
        }
    })


# -----------------------------
# PROFILE
# -----------------------------
@auth.route("/auth/profile", methods=["GET"])
def profile():

    user = User.query.first()

    if not user:
        return jsonify({
            "error": "No user found"
        }), 404

    return jsonify({
        "id": user.id,
        "name": user.name,
        "email": user.email,
        "role": user.role,
        "address": user.address,
        "city": user.city,
        "state": user.state,
        "pincode": user.pincode,
        "phone": user.phone,
        "savedAddresses": [],
        "paymentMethods": []
    })


# -----------------------------
# UPDATE PROFILE
# -----------------------------
@auth.route("/auth/profile", methods=["PUT"])
def update_profile():

    data = request.get_json()

    user = User.query.first()

    if not user:
        return jsonify({
            "error": "No user found"
        }), 404

    user.name = data.get("name", user.name)
    user.phone = data.get("phone", user.phone)
    user.address = data.get("address", user.address)
    user.city = data.get("city", user.city)
    user.state = data.get("state", user.state)
    user.pincode = data.get("pincode", user.pincode)

    db.session.commit()

    return jsonify({
        "success": True,
        "user": {
            "id": user.id,
            "name": user.name,
            "email": user.email,
            "role": user.role,
            "address": user.address,
            "city": user.city,
            "state": user.state,
            "pincode": user.pincode,
            "phone": user.phone,
            "savedAddresses": [],
            "paymentMethods": []
        }
    })