from pydantic import BaseModel, Field


class BobotRequest(BaseModel):
    air: int = Field(default=3, ge=1, le=5)
    protein: int = Field(default=5, ge=1, le=5)
    energi: int = Field(default=2, ge=1, le=5)
    lemak: int = Field(default=3, ge=1, le=5)
    besi: int = Field(default=2, ge=1, le=5)


class RecommendationRequest(BaseModel):
    bobot: BobotRequest = Field(default_factory=BobotRequest)