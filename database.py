# Reference / checkpoint file — NOT a starter file to copy-paste from.
#
# Unchanged since Topic 3 — included here too so this folder is a
# complete, runnable checkpoint on its own. Replace "yourpassword" with
# your actual MySQL root password.
import os
from dotenv import load_dotenv

from sqlalchemy import create_engine
from sqlalchemy.orm import declarative_base, sessionmaker


# # Load environment variables
load_dotenv()

# Get database URL from .env
DATABASE_URL = os.getenv("DATABASE_URL")
# create database engine
engine = create_engine(DATABASE_URL)
# create session
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
# create Base class
Base = declarative_base()
