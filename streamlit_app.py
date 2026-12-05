from pathlib import Path

import streamlit as st
from fastapi import FastAPI
from starlette.routing import Mount

from backend.main import lifespan, router

api = FastAPI(docs_url=None, redoc_url=None, openapi_url=None)
api.include_router(router)

app = st.App(
    Path(__file__).with_name("streamlit_ui.py"),
    routes=[Mount("/api", app=api)],
    lifespan=lifespan,
)
