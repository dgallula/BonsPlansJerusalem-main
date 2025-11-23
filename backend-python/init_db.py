from app.core.database import Base, engine
from app.models.models import User, Restaurant, BonPlan, BlogPost, ContactMessage

def init_db():
    """Initialiser la base de données"""
    Base.metadata.create_all(bind=engine)
    print("✅ Base de données initialisée avec succès!")

if __name__ == "__main__":
    init_db()
