from django.contrib import admin
from .models import Task


@admin.register(Task)
class TaskAdmin(admin.ModelAdmin):
    list_display = ("title", "owner", "priority", "status", "category", "due_date", "created_at")
    list_filter = ("status", "priority", "category")
    search_fields = ("title", "description", "owner__username")
    autocomplete_fields = ("owner",)
    date_hierarchy = "created_at"
