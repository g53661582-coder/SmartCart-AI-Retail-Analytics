from flask import Flask
from flask_cors import CORS
from config import Config
from models import db
from routes.auth import auth
from routes.product import product
from routes.order import order
from routes.dashboard import dashboard

app = Flask(__name__)
app.config.from_object(Config)

CORS(app)

db.init_app(app)

app.register_blueprint(auth, url_prefix="/api")
app.register_blueprint(product, url_prefix="/api")
app.register_blueprint(order, url_prefix="/api")
app.register_blueprint(dashboard, url_prefix="/api")
@app.route("/")
def home():
    return {"message": "SmartCart Backend Running Successfully"}

with app.app_context():
    db.create_all()

if __name__ == "__main__":
    app.run(debug=True, port=5000)