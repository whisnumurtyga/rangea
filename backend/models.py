from typing import Annotated, Literal
from uuid import uuid4

from pydantic import BaseModel, Field, StringConstraints

Name = Annotated[str, StringConstraints(strip_whitespace=True, min_length=1, max_length=100)]
Color = Annotated[str, StringConstraints(pattern=r"^#[0-9a-fA-F]{6}$")]
Frame = Literal["1h", "4h", "1d", "1w", "1mo"]
Source = Literal["dukascopy", "csv", "demo"]
DrawingType = Literal["horizontal", "horizontalRay", "trend", "ray", "vertical", "rectangle",
                      "brush", "text", "fib", "priceRange", "dateRange", "long", "short"]


def new_id():
    return str(uuid4())


class Point(BaseModel):
    time: float = Field(ge=0, le=4102444800, allow_inf_nan=False)
    price: float = Field(allow_inf_nan=False)


class Style(BaseModel):
    color: Color = "#b9a1f6"
    fill: Color = "#a782ed"
    opacity: float = Field(default=0.85, ge=0, le=1)
    fillOpacity: float = Field(default=0.15, ge=0, le=1)
    width: float = Field(default=1.5, ge=1, le=8)
    dash: Literal["solid", "dashed", "dotted"] = "solid"


class Drawing(BaseModel):
    id: Name = Field(default_factory=new_id)
    type: DrawingType
    name: Name
    points: list[Point] = Field(min_length=1, max_length=1500)
    style: Style = Field(default_factory=Style)
    text: str = Field(default="", max_length=500)
    hidden: bool = False
    locked: bool = False


class Mapping(BaseModel):
    id: Name = Field(default_factory=new_id)
    name: Name
    drawings: list[Drawing] = Field(default_factory=list, max_length=500)
    hidden: bool = False


class ChartSettings(BaseModel):
    source: Source = "dukascopy"
    normalize: bool = True
    zone: Literal["Asia/Jakarta", "America/New_York", "UTC"] = "Asia/Jakarta"
    grid: bool = True


class Workspace(BaseModel):
    id: Name = Field(default_factory=new_id)
    name: Name
    symbol: Literal["XAUUSD"] = "XAUUSD"
    frame: Frame = "1h"
    settings: ChartSettings = Field(default_factory=ChartSettings)
    mappings: list[Mapping] = Field(default_factory=lambda: [Mapping(name="Mapping utama")], max_length=100)
    activeMapping: str | None = None
    view: dict[str, tuple[int, int]] = Field(default_factory=dict, max_length=15)


class Template(BaseModel):
    name: Name
    style: Style


class NewAlert(BaseModel):
    label: Name
    level: float = Field(gt=0, lt=1_000_000, allow_inf_nan=False)
    condition: Literal["up", "down", "touch"]
    repeat: bool = False


class AlertState(BaseModel):
    active: bool


class Tick(BaseModel):
    timestamp: float = Field(gt=0, allow_inf_nan=False)
    price: float = Field(gt=0, lt=1_000_000, allow_inf_nan=False)
    symbol: Literal["XAUUSD"] = "XAUUSD"
    provider: Literal["dukascopy"] = "dukascopy"
    side: Literal["BID"] = "BID"
