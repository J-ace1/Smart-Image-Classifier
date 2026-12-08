from .base import MeasurementBase
from extensions import db


class Temperature(MeasurementBase):
    __tablename__ = "temperatures"
    celsius = db.Column(db.Float, nullable=False)
