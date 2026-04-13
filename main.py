from pathlib import Path
from fastapi import FastAPI, Request
from fastapi.responses import HTMLResponse
from fastapi.staticfiles import StaticFiles
from fastapi.templating import Jinja2Templates
import uvicorn

BASE_DIR = Path(__file__).resolve().parent

app = FastAPI()

app.mount("/static", StaticFiles(directory=BASE_DIR / "static"), name="static")
templates = Jinja2Templates(directory=str(BASE_DIR / "templates"))


@app.get("/", response_class=HTMLResponse)
async def home(request: Request):
    return templates.TemplateResponse(
        request=request,
        name="index.html",
        context={}
    )

@app.get("/priority-popup", response_class=HTMLResponse)
async def priority_popup(request: Request):
    return templates.TemplateResponse(
        request=request,
        name="prioritylist_pu.html",
        context={}
    )

@app.get("/add-company-popup", response_class=HTMLResponse)
async def add_company_popup(request: Request):
    return templates.TemplateResponse(
        request=request,
        name="addcompany_pu.html",
        context={}
    )

@app.get("/add-employee-popup", response_class=HTMLResponse)
async def add_employee_popup(request: Request):
    return templates.TemplateResponse(
        request=request,
        name="addemployee_pu.html",
        context={}
    )

if __name__ == "__main__":
    uvicorn.run("main:app", host="0.0.0.0", port=8010, reload=True)