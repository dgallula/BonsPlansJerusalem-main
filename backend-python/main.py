from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.api.v1 import restaurants, auth, bons_plans, blog, contact
from app.core.config import settings

app = FastAPI(
    title=settings.PROJECT_NAME,
    version=settings.VERSION,
    description="API pour BonsPlansJerusalem - Les meilleurs restaurants de Jérusalem"
)

# Configuration CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.get_allowed_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Routes
app.include_router(auth.router, prefix="/api/v1/auth", tags=["Authentication"])
app.include_router(restaurants.router, prefix="/api/v1/restaurants", tags=["Restaurants"])
app.include_router(bons_plans.router, prefix="/api/v1/bons-plans", tags=["Bons Plans"])
app.include_router(blog.router, prefix="/api/v1/blog", tags=["Blog"])
app.include_router(contact.router, prefix="/api/v1/contact", tags=["Contact"])

@app.get("/")
async def root():
    return {
        "message": "Bienvenue sur l'API BonsPlansJerusalem",
        "version": settings.VERSION,
        "docs": "/docs"
    }

@app.get("/health")
async def health_check():
    return {"status": "healthy"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
