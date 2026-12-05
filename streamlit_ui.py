import streamlit as st

from aurum_desk_component import aurum_desk_component

st.set_page_config(page_title="Trade Mastery — Chart XAUUSD", layout="wide", initial_sidebar_state="collapsed")
aurum_desk_component(key="aurum_desk")
