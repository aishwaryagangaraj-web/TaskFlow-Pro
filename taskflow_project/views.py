from django.contrib.auth.decorators import login_required
from django.shortcuts import redirect, render
from django.views.decorators.csrf import ensure_csrf_cookie


@ensure_csrf_cookie
def landing(request):
    return render(request, "index.html")


@ensure_csrf_cookie
def login_page(request):
    if request.user.is_authenticated:
        return redirect("dashboard-page")
    return render(request, "login.html")


@ensure_csrf_cookie
def register_page(request):
    if request.user.is_authenticated:
        return redirect("dashboard-page")
    return render(request, "register.html")


@login_required
@ensure_csrf_cookie
def dashboard_page(request):
    return render(request, "dashboard.html")


@login_required
@ensure_csrf_cookie
def tasks_page(request):
    return render(request, "tasks.html")
