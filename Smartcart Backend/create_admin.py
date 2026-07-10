from app import app
from models import db, User

with app.app_context():

    # Check if admin already exists
    admin = User.query.filter_by(email="admin@smartcart.com").first()

    if not admin:
        admin = User(
            name="Administrator",
            email="admin@smartcart.com",
            password="admin123",
            role="admin"
        )
        db.session.add(admin)

    # Check if customer already exists
    customer = User.query.filter_by(email="customer@smartcart.com").first()

    if not customer:
        customer = User(
            name="Demo Customer",
            email="customer@smartcart.com",
            password="customer123",
            role="customer"
        )
        db.session.add(customer)

    db.session.commit()

    print("✅ Admin and Customer created successfully!")