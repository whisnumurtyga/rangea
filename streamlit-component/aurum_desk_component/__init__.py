import streamlit as st

_mount = st.components.v2.component(
    "aurum-desk-component.aurum_desk_component",
    js="index-*.js",
    css="aurum.css",
    html='<div class="aurum-streamlit"></div>',
)


def aurum_desk_component(*, key: str) -> None:
    _mount(key=key, width="stretch")
