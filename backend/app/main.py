import os

from fastapi import Depends, FastAPI, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from fastapi.security import OAuth2PasswordRequestForm
from sqlalchemy.orm import Session

from . import crud, models, schemas
from .auth import ACCESS_TOKEN_EXPIRE_MINUTES, authenticate_user, create_access_token, get_current_user, get_password_hash
from .database import engine, get_db
import os

# If DEBUGPY=1 is set in the environment, enable debugpy and optionally
# wait for the debugger to attach. This works with the auto-reloader
# because the worker process will import this module and start debugpy.
if os.getenv("DEBUGPY") == "1":
    try:
        import debugpy

        host = os.getenv("DEBUGPY_HOST", "0.0.0.0")
        port = int(os.getenv("DEBUGPY_PORT", "5678"))
        debugpy.listen((host, port))
        print(f"debugpy listening on {host}:{port}")
        if os.getenv("DEBUGPY_WAIT", "1") == "1":
            print("Waiting for debugger to attach (DEBUGPY_WAIT=1)...")
            debugpy.wait_for_client()
    except Exception as _e:
        print("debugpy failed to start:", _e)

models.Base.metadata.create_all(bind=engine)



app = FastAPI(title="Suppliers Management API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "https://supply-chain-c1on7hqzb-distribution-umesh.vercel.app", "https://supply-chain-git-master-distribution-umesh.vercel.app", "https://supply-chain-green.vercel.app"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.post("/token", response_model=schemas.Token)
def login_for_access_token(form_data: OAuth2PasswordRequestForm = Depends(), db: Session = Depends(get_db)):
    user = authenticate_user(db, form_data.username, form_data.password)
    if not user:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect username or password",
            headers={"WWW-Authenticate": "Bearer"},
        )
    access_token = create_access_token(
        data={"sub": user.username}
    )
    return {"access_token": access_token, "token_type": "bearer"}


@app.post("/users/", response_model=schemas.UserOut)
def create_user(user: schemas.UserCreate, db: Session = Depends(get_db)):
    print("ENTER create_user")
    db_user = crud.get_user(db, username=user.username)
    print("User password:", user.password)
    if db_user:
        raise HTTPException(status_code=400, detail="Username already registered")
    if len(user.password.encode("utf-8")) > 72:
        raise HTTPException(status_code=400, detail="Password must be 72 bytes or fewer")
    hashed_password = get_password_hash(user.password)
    print("Creating user with hashed password:", hashed_password)
    user_obj = models.User(username=user.username, hashed_password=hashed_password)
    db.add(user_obj)
    db.commit()
    db.refresh(user_obj)
    return user_obj



@app.get("/particulars/", response_model=list[schemas.ParticularOut])
def list_particulars(db: Session = Depends(get_db), current_user: models.User = Depends(get_current_user)):
    return crud.get_particulars(db)


@app.post("/particulars/", response_model=schemas.ParticularOut)
def create_particular(particular: schemas.ParticularCreate, db: Session = Depends(get_db), current_user: models.User = Depends(get_current_user)):
    existing = db.query(models.Particular).filter(models.Particular.name == particular.name).first()
    if existing:
        return existing
    return crud.create_particular(db, particular)


@app.get("/clients/", response_model=list[schemas.ClientOut])
def read_clients(skip: int = 0, limit: int = 100, db: Session = Depends(get_db), current_user: models.User = Depends(get_current_user)):
    return crud.get_clients(db)[skip: skip + limit]


@app.post("/clients/", response_model=schemas.ClientOut)
def create_client(client: schemas.ClientCreate, db: Session = Depends(get_db), current_user: models.User = Depends(get_current_user)):
    return crud.create_client(db, client)


@app.get("/clients/{client_id}", response_model=schemas.ClientSummary)
def get_client_summary(client_id: int, db: Session = Depends(get_db), current_user: models.User = Depends(get_current_user)):
    summary = crud.get_client_summary(db, client_id)
    if not summary:
        raise HTTPException(status_code=404, detail="Client not found")
    return summary


@app.post("/clients/{client_id}/transactions/", response_model=schemas.TransactionOut)
def create_transaction(client_id: int, transaction: schemas.TransactionCreate, db: Session = Depends(get_db), current_user: models.User = Depends(get_current_user)):
    client = crud.get_client(db, client_id)
    if not client:
        raise HTTPException(status_code=404, detail="Client not found")
    return crud.create_transaction(db, client_id, transaction)


@app.put("/clients/{client_id}", response_model=schemas.ClientOut)
def update_client(client_id: int, client: schemas.ClientUpdate, db: Session = Depends(get_db), current_user: models.User = Depends(get_current_user)):
    db_client = crud.get_client(db, client_id)
    if not db_client:
        raise HTTPException(status_code=404, detail="Client not found")
    return crud.update_client(db, db_client, client)


@app.delete("/clients/{client_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_client(client_id: int, db: Session = Depends(get_db), current_user: models.User = Depends(get_current_user)):
    db_client = crud.get_client(db, client_id)
    if not db_client:
        raise HTTPException(status_code=404, detail="Client not found")
    crud.delete_client(db, db_client)
    return


@app.put("/clients/{client_id}/transactions/{transaction_id}", response_model=schemas.TransactionOut)
def update_transaction(client_id: int, transaction_id: int, transaction: schemas.TransactionUpdate, db: Session = Depends(get_db), current_user: models.User = Depends(get_current_user)):
    db_transaction = crud.get_transaction(db, client_id, transaction_id)
    if not db_transaction:
        raise HTTPException(status_code=404, detail="Transaction not found")
    return crud.update_transaction(db, db_transaction, transaction)


@app.delete("/clients/{client_id}/transactions/{transaction_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_transaction(client_id: int, transaction_id: int, db: Session = Depends(get_db), current_user: models.User = Depends(get_current_user)):
    db_transaction = crud.get_transaction(db, client_id, transaction_id)
    if not db_transaction:
        raise HTTPException(status_code=404, detail="Transaction not found")
    crud.delete_transaction(db, db_transaction)
    return


@app.post("/import-excel/")
def import_excel(file_path: str, db: Session = Depends(get_db), current_user: models.User = Depends(get_current_user)):
    import openpyxl
    workbook = openpyxl.load_workbook(file_path)
    for sheet_name in workbook.sheetnames:
        sheet = workbook[sheet_name]
        client = crud.get_client_by_name(db, sheet_name)
        if not client:
            client = crud.create_client(db, schemas.ClientCreate(name=sheet_name))
        headers = [cell.value for cell in sheet[1]]
        for row in sheet.iter_rows(min_row=2, values_only=True):
            if not any(row):
                continue
            row_data = dict(zip(headers, row))
            transaction = schemas.TransactionCreate(
                date=str(row_data.get("date") or row_data.get("Date") or ""),
                description=row_data.get("description") or row_data.get("Description") or "",
                kind=row_data.get("kind") or row_data.get("Kind") or "sale",
                quantity=float(row_data.get("quantity") or row_data.get("Quantity") or 0),
                unit_price=float(row_data.get("unit_price") or row_data.get("Unit Price") or 0),
                amount=float(row_data.get("amount") or row_data.get("Amount") or 0),
                paid_amount=float(row_data.get("paid_amount") or row_data.get("Paid") or 0),
            )
            crud.create_transaction(db, client.id, transaction)
    return {"detail": "Import completed"}
