from rest_framework import serializers
from .models import Task


class TaskSerializer(serializers.ModelSerializer):
    is_overdue = serializers.ReadOnlyField()

    class Meta:
        model = Task
        fields = (
            "id", "title", "description", "priority", "status", "category",
            "due_date", "created_at", "updated_at", "is_overdue",
        )
        read_only_fields = ("created_at", "updated_at")

    def validate_title(self, value):
        value = value.strip()
        if len(value) < 3:
            raise serializers.ValidationError("Title must contain at least 3 characters.")
        return value
