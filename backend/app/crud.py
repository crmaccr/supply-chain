from sqlalchemy.orm import Session

from . import models, schemas


def get_user(db: Session, username: str):
    return db.query(models.User).filter(models.User.username == username).first()


def create_user(db: Session, user: schemas.UserCreate, hashed_password: str):
    db_user = models.User(username=user.username, hashed_password=hashed_password)
    db.add(db_user)
    print("Creating user:", user.username)
    db.commit()
    db.refresh(db_user)
    return db_user


def get_client(db: Session, client_id: int):
    return db.query(models.Client).filter(models.Client.id == client_id).first()


def get_client_by_name(db: Session, name: str):
    return db.query(models.Client).filter(models.Client.name == name).first()


def get_clients(db: Session):
    return db.query(models.Client).all()


def create_client(db: Session, client: schemas.ClientCreate):
    db_client = models.Client(name=client.name, description=client.description)
    db.add(db_client)
    db.commit()
    db.refresh(db_client)
    return db_client


def get_transactions(db: Session, client_id: int):
    return db.query(models.Transaction).filter(models.Transaction.client_id == client_id).all()


def create_transaction(db: Session, client_id: int, transaction: schemas.TransactionCreate):
    db_transaction = models.Transaction(client_id=client_id, **transaction.dict())
    db.add(db_transaction)
    db.commit()
    db.refresh(db_transaction)
    return db_transaction


def get_transaction(db: Session, client_id: int, transaction_id: int):
    return db.query(models.Transaction).filter(
        models.Transaction.id == transaction_id,
        models.Transaction.client_id == client_id,
    ).first()


def update_transaction(db: Session, transaction: models.Transaction, updated: schemas.TransactionUpdate):
    for key, value in updated.dict().items():
        setattr(transaction, key, value)
    db.commit()
    db.refresh(transaction)
    return transaction


def delete_transaction(db: Session, transaction: models.Transaction):
    db.delete(transaction)
    db.commit()


def update_client(db: Session, client: models.Client, updated: schemas.ClientUpdate):
    client.name = updated.name
    client.description = updated.description
    db.commit()
    db.refresh(client)
    return client


def delete_client(db: Session, client: models.Client):
    db.query(models.Transaction).filter(models.Transaction.client_id == client.id).delete()
    db.delete(client)
    db.commit()


def get_client_summary(db: Session, client_id: int):
    client = get_client(db, client_id)
    if not client:
        return None
    transactions = get_transactions(db, client_id)
    total_amount = sum(item.amount for item in transactions)
    total_paid = sum(item.paid_amount for item in transactions)
    return {
        "client": client,
        "transactions": transactions,
        "total_amount": total_amount,
        "total_paid": total_paid,
        "total_due": total_amount - total_paid,
    }


def get_particulars(db: Session):
    return db.query(models.Particular).order_by(models.Particular.name).all()


def create_particular(db: Session, particular: schemas.ParticularCreate):
    db_p = models.Particular(name=particular.name)
    db.add(db_p)
    db.commit()
    db.refresh(db_p)
    return db_p
