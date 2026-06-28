from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from sqlalchemy import func
from app.database.connection import get_db
from app.models.models import Product, Customer, Order
from app.schemas.schemas import DashboardStats

router = APIRouter()

LOW_STOCK_THRESHOLD = 10


@router.get("/stats", response_model=DashboardStats)
def get_dashboard_stats(db: Session = Depends(get_db)):
    total_products = db.query(func.count(Product.id)).scalar() or 0
    total_customers = db.query(func.count(Customer.id)).scalar() or 0
    total_orders = db.query(func.count(Order.id)).scalar() or 0
    total_revenue = db.query(func.sum(Order.total_amount)).scalar() or 0.0
    total_stock = db.query(func.sum(Product.quantity)).scalar() or 0
    low_stock = db.query(Product).filter(
        Product.quantity > 0, Product.quantity <= LOW_STOCK_THRESHOLD
    ).all()
    out_of_stock_count = db.query(func.count(Product.id)).filter(Product.quantity == 0).scalar() or 0

    return DashboardStats(
        total_products=total_products,
        total_customers=total_customers,
        total_orders=total_orders,
        total_revenue=round(float(total_revenue), 2),
        total_stock=int(total_stock),
        low_stock_count=len(low_stock),
        out_of_stock_count=out_of_stock_count,
        low_stock_products=low_stock
    )
