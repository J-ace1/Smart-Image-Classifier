from .base import MeasurementBase
from extensions import db


class BloodGlucose(MeasurementBase):
    __tablename__ = "blood_glucose"
    value = db.Column(db.Float, nullable=False)
    unit = db.Column(db.String(10), nullable=False)
