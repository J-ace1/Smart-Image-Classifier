from extensions import db
from utils import iso, utcnow


class Notification(db.Model):
    __tablename__ = "notifications"

    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer, db.ForeignKey("users.id"), nullable=False, index=True)
    category = db.Column(db.String(20), nullable=False)
    severity = db.Column(db.String(10), nullable=False)
    reading_id = db.Column(db.Integer)
    title = db.Column(db.String(150), nullable=False)
    message = db.Column(db.Text, nullable=False)
    is_read = db.Column(db.Boolean, nullable=False, default=False)
    created_at = db.Column(db.DateTime, nullable=False, default=utcnow)

    def to_dict(self):
        return {
            "id": self.id,
            "category": self.category,
            "severity": self.severity,
            "reading_id": self.reading_id,
            "title": self.title,
            "message": self.message,
            "is_read": self.is_read,
            "created_at": iso(self.created_at),
        }
