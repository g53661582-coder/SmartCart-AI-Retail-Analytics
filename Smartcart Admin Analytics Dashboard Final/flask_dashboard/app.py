import os
import sqlite3
from flask import Flask, render_template, jsonify, request

app = Flask(__name__)

# Config: Future-ready SQLite database path
DATABASE_PATH = os.path.join(os.path.abspath(os.path.dirname(__file__)), 'smartcart.db')

def get_db_connection():
    """
    Returns a sqlite3 connection object.
    Pre-wired for future SQLite database integration with dictionary-like row access.
    """
    conn = sqlite3.connect(DATABASE_PATH)
    conn.row_factory = sqlite3.Row
    return conn

# Helper function to initialize database tables (SQLite ready)
def init_db():
    """
    Optional initializer to scaffold SQLite schema for store analytics.
    Uncomment call below if initializing a fresh database.
    """
    if not os.path.exists(DATABASE_PATH):
        conn = get_db_connection()
        # Seed tables for items, categorical revenue, sales history logs, and associations
        conn.execute('''
            CREATE TABLE IF NOT EXISTS inventory_stats (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                product_name TEXT UNIQUE NOT NULL,
                category TEXT NOT NULL,
                current_stock INTEGER NOT NULL,
                daily_velocity REAL NOT NULL,
                unit_price REAL NOT NULL
            )
        ''')
        conn.execute('''
            CREATE TABLE IF NOT EXISTS sales_history (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                period_name TEXT NOT NULL,
                actual_revenue REAL,
                forecasted_revenue REAL
            )
        ''')
        
        # Insert seeding indicators
        cursor = conn.cursor()
        cursor.execute("SELECT COUNT(*) FROM inventory_stats")
        if cursor.fetchone()[0] == 0:
            conn.execute("INSERT INTO inventory_stats (product_name, category, current_stock, daily_velocity, unit_price) VALUES (?, ?, ?, ?, ?)",
                         ('Samsung Galaxy S25', 'Smartphones', 12, 4.5, 79999.00))
            conn.execute("INSERT INTO inventory_stats (product_name, category, current_stock, daily_velocity, unit_price) VALUES (?, ?, ?, ?, ?)",
                         ('MacBook Air M2', 'Laptops', 48, 1.2, 86900.00))
            conn.execute("INSERT INTO inventory_stats (product_name, category, current_stock, daily_velocity, unit_price) VALUES (?, ?, ?, ?, ?)",
                         ('Sony WH-1000XM5', 'Audio Tech', 8, 2.1, 29999.00))
            
            # Seed history logs
            conn.execute("INSERT INTO sales_history (period_name, actual_revenue) VALUES ('Jan 2026', 1200000)")
            conn.execute("INSERT INTO sales_history (period_name, actual_revenue) VALUES ('Feb 2026', 1450000)")
            conn.execute("INSERT INTO sales_history (period_name, actual_revenue) VALUES ('Mar 2026', 1350000)")
            conn.execute("INSERT INTO sales_history (period_name, actual_revenue) VALUES ('Apr 2026', 1680000)")
            conn.execute("INSERT INTO sales_history (period_name, actual_revenue) VALUES ('May 2026', 1820000)")
            conn.execute("INSERT INTO sales_history (period_name, actual_revenue) VALUES ('Jun 2026', 1950000)")
        conn.commit()
        conn.close()

# Ensure schema is provisioned on startup
try:
    init_db()
except Exception as e:
    print(f"Database initialization deferred (or read-only environment): {e}")

@app.route('/')
@app.route('/dashboard')
def dashboard():
    """
    Renders the beautiful modular premium AI Analytics dashboard template.
    """
    return render_template('dashboard.html')

@app.route('/api/insights', methods=['GET'])
def get_ai_insights():
    """
    API Endpoint returning premium AI diagnostic insights.
    Fully extensible to fetch from SQLite database or dynamic triggers.
    """
    insights = [
        {
            "id": "sales_expansion",
            "type": "growth",
            "confidence": 94.2,
            "title": "Sales are expected to increase next month.",
            "description": "Macroeconomic retail indicators, localized festive seasonality, and search-volume spikes project a +18.5% sales expansion across our catalog next month.",
            "metric": "+1.8x velocity",
            "action": "Simulate Forecast"
        },
        {
            "id": "revenue_leader",
            "type": "leader",
            "confidence": 98.5,
            "title": "Laptops are the highest revenue generating category.",
            "description": "Laptops contributed 32.5% of total store revenue this quarter, driven by MacBook Air and enterprise workstation upgrades. Margins remain stable.",
            "metric": "SHARE: 32.5% of gross value",
            "action": "Deep Dive"
        },
        {
            "id": "cross_sell_affinity",
            "type": "affinity",
            "confidence": 87.1,
            "title": "Customers purchasing smartphones frequently purchase wireless earbuds.",
            "description": "Association mining discovered a 42% cart overlap. Prompting wireless earbuds as a post-addition pop-up increases attachment rate by 14.5%.",
            "metric": "LIFT INDEX: 2.4x",
            "action": "Configure Rules"
        },
        {
            "id": "profit_maxima",
            "type": "profitability",
            "confidence": 95.3,
            "title": "Apple products generated maximum profit this month.",
            "description": "Apple accessories and hardware yielded a premium 42.8% gross margin contribution, outpacing competitors. We suggest highlighting them in banners.",
            "metric": "MARGIN: 42.8% Average",
            "action": "Boost Category"
        },
        {
            "id": "stockout_risk",
            "type": "stockout",
            "confidence": 99.1,
            "title": "Inventory of Samsung Galaxy S25 is running low.",
            "description": "Velocity surged to 4.5 units/day. Remaining 12 stock units will be completely depleted in 2.6 days. Order pipeline has not triggered yet.",
            "metric": "STATUS: 2.6 days coverage left",
            "action": "Stock replenishment"
        },
        {
            "id": "cart_behavior",
            "type": "abandonment",
            "confidence": 89.4,
            "title": "Cart abandonment is highest between 8 PM and 10 PM.",
            "description": "Data shows customers add items to cart and browse but bounce before paying. Recommendation: trigger a micro-coupon code push during this window.",
            "metric": "BOUNCE RATE: 48% Peak",
            "action": "Schedule Push"
        }
    ]
    return jsonify({"status": "success", "insights": insights})

@app.route('/api/simulation', methods=['POST'])
def calculate_simulation():
    """
    Takes interactive simulation parameters (budget multiplier, discount depth, seasonality sliders)
    and computes dynamic projections for sales forecasting and business growth targets.
    """
    data = request.get_json() or {}
    marketing_multiplier = float(data.get('marketingMultiplier', 1.2))
    discount_depth = float(data.get('pricingDiscount', 10.0))
    seasonal_surge = bool(data.get('seasonalSurge', False))
    festive_surge = bool(data.get('festiveSurge', False))

    # Base projection levels for next 3 months
    base_jul = 2100000
    base_aug = 2300000
    base_sep = 2550000

    # Calculate modifier coefficients
    seasonality_factor = 1.15 if seasonal_surge else 1.0
    festive_factor = 1.30 if festive_surge else 1.0
    discount_coefficient = 1.0 + (discount_depth / 100.0) * 0.4

    proj_jul = int(base_jul * marketing_multiplier * discount_coefficient * seasonality_factor * festive_factor)
    proj_aug = int(base_aug * marketing_multiplier * discount_coefficient * seasonality_factor * festive_factor)
    proj_sep = int(base_sep * marketing_multiplier * discount_coefficient * seasonality_factor * festive_factor)

    return jsonify({
        "status": "success",
        "projections": {
            "July": proj_jul,
            "August": proj_aug,
            "September": proj_sep
        },
        "metrics": {
            "gross_margin": f"₹{int((proj_jul + proj_aug + proj_sep) * 0.35):,}",
            "ltv": f"₹{(48200 * marketing_multiplier):.0f}",
            "roi": f"{(4.8 * marketing_multiplier):.1f}x",
            "aov": f"₹{int(8450 * (1.0 - (discount_depth/200.0))):,}"
        }
    })

if __name__ == '__main__':
    # Host on 0.0.0.0 and port 3000 for standard local server ingress
    app.run(host='0.0.0.0', port=5000, debug=True)
