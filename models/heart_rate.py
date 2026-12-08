from .base import MeasurementBase
from extensions import db


class HeartRate(MeasurementBase):
    __tablename__ = "heart_rates"
    bpm = db.Column(db.Integer, nullable=False)
