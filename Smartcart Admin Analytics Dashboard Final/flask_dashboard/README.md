# SmartCart AI Analytics & Admin Dashboard (Flask Integration Pack)

This directory contains a complete, production-ready, modular Flask project structure designed to host the **AI Analytics, Insights & Operations Dashboard**. It translates the interactive bento-grid components, future forecast sandboxes, and stock depletion monitors into a modular server-side architecture.

---

## 📁 Project Structure

```text
/flask_dashboard
├── app.py                  # Main Flask application with API endpoints & SQLite bootstrap
├── requirements.txt        # Python package requirements
├── README.md               # Integration & startup instruction manual
├── static/
│   ├── css/
│   │   └── styles.css      # Custom animations, transitions & scrollbar style overrides
│   └── js/
│       └── dashboard.js    # Client-side state, tab actions & dynamic Chart.js updating
└── templates/
    ├── base.html           # Tailwind CSS & Lucide Icons administrative base layout
    └── dashboard.html      # Highly responsive HTML bento-grid bento layout for Admin Page
```

---

## ⚙️ How to Run Standalone

To test or host the admin dashboard as a standalone service, run:

1. **Set up a Python virtual environment**:
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   ```

2. **Install dependencies**:
   ```bash
   pip install -r requirements.txt
   ```

3. **Start the Flask server**:
   ```bash
   python app.py
   ```
   *The application will boot at `http://127.0.0.1:5000` (and is pre-configured to bind on port `5000` or custom system ports).*

---

## 💾 SQLite Database Integration

The dashboard is fully built for future SQLite database integration. Inside `app.py`, the SQLite connection helper is already pre-wired:

```python
import sqlite3

def get_db_connection():
    conn = sqlite3.connect('smartcart.db')
    conn.row_factory = sqlite3.Row  # Returns dictionary-like rows for easy JSON serialization
    return conn
```

### Seeding Scheme
On initial startup, `app.py` automatically initializes `smartcart.db` and generates default tables for `inventory_stats` (stock quantities, velocities, prices) and `sales_history` logs.

To hook this up directly to your active customer database, simply update the `DATABASE_PATH` variable in `app.py` to point to your existing SQLite database file.

---

## 🔌 Integrating into an Existing SmartCart Website

If your existing website is also a **Flask Application**, you can merge this dashboard directly without running a separate server process.

### Step 1: Copy Assets & Templates
- Copy the contents of `/flask_dashboard/static/` to your existing Flask app's static folder.
- Copy `/flask_dashboard/templates/dashboard.html` and `base.html` to your existing templates folder.

### Step 2: Use a Flask Blueprint
We recommend organizing the admin panel as a separate **Blueprint**. Create an `admin_blueprint.py` or embed it inside your existing routes:

```python
from flask import Blueprint, render_template, jsonify, request

admin_bp = Blueprint('admin', __name__, static_folder='static', template_folder='templates')

@admin_bp.route('/admin/dashboard')
def admin_dashboard():
    return render_template('dashboard.html')

# Register it in your primary app.py:
# from admin_blueprint import admin_bp
# app.register_blueprint(admin_bp)
```

### Step 3: Connect Active SQLite Queries
Change the mock endpoints in `app.py` to query your actual database. For instance, to return actual dynamic insights, simply query your orders or products table:

```python
@admin_bp.route('/api/insights')
def dynamic_insights():
    conn = get_db_connection()
    low_stock_items = conn.execute("SELECT * FROM products WHERE stock < 15").fetchall()
    conn.close()
    
    # Process low_stock_items into the JSON payload returned to dashboard.js
    ...
```
