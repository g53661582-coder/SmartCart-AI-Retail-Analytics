from flask_sqlalchemy import SQLAlchemy

db = SQLAlchemy()

# -------------------------
# USER TABLE
# -------------------------
class User(db.Model):
    __tablename__ = "users"

    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(100), nullable=False)
    email = db.Column(db.String(120), unique=True, nullable=False)
    password = db.Column(db.String(120), nullable=False)
    role = db.Column(db.String(20), nullable=False)

    address = db.Column(db.Text, default="")
    city = db.Column(db.String(100), default="")
    state = db.Column(db.String(100), default="")
    pincode = db.Column(db.String(20), default="")
    phone = db.Column(db.String(20), default="")

    def __repr__(self):
        return f"<User {self.email}>"


# -------------------------
# PRODUCT TABLE
# -------------------------
class Product(db.Model):
    __tablename__ = "products"

    id = db.Column(db.String(50), primary_key=True)

    name = db.Column(db.String(250), nullable=False)
    brand = db.Column(db.String(100))
    category = db.Column(db.String(100))

    description = db.Column(db.Text)

    original_price = db.Column(db.Float)
    discount_price = db.Column(db.Float)
    discount_percentage = db.Column(db.Integer)

    rating = db.Column(db.Float)
    reviews_count = db.Column(db.Integer)

    stock = db.Column(db.Integer)

    seller_name = db.Column(db.String(150))

    image = db.Column(db.Text)

    is_best_seller = db.Column(db.Boolean, default=False)
    is_trending = db.Column(db.Boolean, default=False)
    is_free_delivery = db.Column(db.Boolean, default=False)
    is_low_stock = db.Column(db.Boolean, default=False)

    def __repr__(self):
        return f"<Product {self.name}>"