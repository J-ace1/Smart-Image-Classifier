from extensions import db
from utils import utcnow


class MeasurementBase(db.Model):
    __abstract__ = True

    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer, db.ForeignKey("users.id"), nullable=False, index=True)
    source = db.Column(db.String(10), nullable=False, default="manual")
    device_name = db.Column(db.String(100))
    measured_at = db.Column(db.DateTime, nullable=False, default=utcnow, index=True)
    created_at = db.Column(db.DateTime, nullable=False, default=utcnow)
