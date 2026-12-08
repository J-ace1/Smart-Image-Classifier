from .base import MeasurementBase
from extensions import db


class BloodPressure(MeasurementBase):
    __tablename__ = "blood_pressures"
    systolic = db.Column(db.Integer, nullable=False)
    diastolic = db.Column(db.Integer, nullable=False)
