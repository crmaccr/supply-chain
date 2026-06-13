from pydantic import BaseModel, validator
from typing import List, Optional


class Token(BaseModel):
    access_token: str
    token_type: str


class TokenData(BaseModel):
    username: Optional[str] = None


class UserBase(BaseModel):
    username: str


class UserCreate(UserBase):
    password: str

    @validator("password")
    def password_length(cls, value: str) -> str:
        if len(value.encode("utf-8")) > 72:
            raise ValueError("Password must be 72 bytes or fewer")
        return value


class UserOut(UserBase):
    id: int

    class Config:
        orm_mode = True


class TransactionBase(BaseModel):
    date: Optional[str]
    description: str
    kind: str
    quantity: Optional[float]
    unit_price: Optional[float]
    amount: float
    paid_amount: float


class TransactionCreate(TransactionBase):
    pass


class TransactionUpdate(TransactionBase):
    pass


class TransactionOut(TransactionBase):
    id: int

    class Config:
        orm_mode = True


class ClientBase(BaseModel):
    name: str
    description: Optional[str] = None


class ClientCreate(ClientBase):
    pass


class ClientUpdate(ClientBase):
    pass


class ClientOut(ClientBase):
    id: int

    class Config:
        orm_mode = True


class ClientSummary(BaseModel):
    client: ClientOut
    total_amount: float
    total_paid: float
    total_due: float
    transactions: List[TransactionOut]


class ParticularBase(BaseModel):
    name: str


class ParticularCreate(ParticularBase):
    pass


class ParticularOut(ParticularBase):
    id: int

    class Config:
        orm_mode = True
