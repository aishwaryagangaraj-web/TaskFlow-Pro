from django.db.models import Case, IntegerField, Q, Value, When
from rest_framework import status
from rest_framework.decorators import action
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework.viewsets import ModelViewSet

from .models import Task
from .permissions import IsTaskOwner
from .serializers import TaskSerializer


class TaskViewSet(ModelViewSet):
    serializer_class = TaskSerializer
    permission_classes = [IsAuthenticated, IsTaskOwner]

    def get_queryset(self):
        queryset = Task.objects.filter(owner=self.request.user)
        params = self.request.query_params
        search = params.get("search", "").strip()
        if search:
            queryset = queryset.filter(Q(title__icontains=search) | Q(description__icontains=search))
        for field in ("status", "priority", "category"):
            value = params.get(field)
            if value:
                queryset = queryset.filter(**{field: value})

        ordering = params.get("ordering", "")
        allowed = {"due_date", "-due_date", "created_at", "-created_at", "title", "-title"}
        if ordering in allowed:
            # Keep tasks without due dates at the end for due-date sorting.
            if ordering.lstrip("-") == "due_date":
                queryset = queryset.annotate(
                    due_is_null=Case(When(due_date__isnull=True, then=Value(1)), default=Value(0), output_field=IntegerField())
                ).order_by("due_is_null", ordering)
            else:
                queryset = queryset.order_by(ordering)
        return queryset

    def perform_create(self, serializer):
        serializer.save(owner=self.request.user)

    @action(detail=True, methods=["patch"])
    def complete(self, request, pk=None):
        task = self.get_object()
        requested_status = request.data.get("status")
        task.status = requested_status if requested_status in {Task.Status.PENDING, Task.Status.COMPLETED} else Task.Status.COMPLETED
        task.save(update_fields=["status", "updated_at"])
        return Response(self.get_serializer(task).data, status=status.HTTP_200_OK)
