from .base import MeasurementBase
from extensions import db


class OxygenSaturation(MeasurementBase):
    __tablename__ = "oxygen_saturations"
    spo2 = db.Column(db.Float, nullable=False)
