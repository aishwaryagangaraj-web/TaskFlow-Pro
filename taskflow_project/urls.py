from django.contrib import admin
from django.urls import include, path

from . import views

urlpatterns = [
    path("admin/", admin.site.urls),
    path("api/auth/", include("accounts.urls")),
    path("api/tasks/", include("tasks.urls")),
    path("api/dashboard/", include("dashboard.urls")),
    path("", views.landing, name="landing"),
    path("login/", views.login_page, name="login-page"),
    path("register/", views.register_page, name="register-page"),
    path("dashboard/", views.dashboard_page, name="dashboard-page"),
    path("tasks/", views.tasks_page, name="tasks-page"),
]
