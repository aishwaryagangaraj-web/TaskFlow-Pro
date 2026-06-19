from django.db.models import Count, Q
from django.utils import timezone
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework.views import APIView

from tasks.models import Task
from tasks.serializers import TaskSerializer


class DashboardStatsView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        tasks = Task.objects.filter(owner=request.user)
        now = timezone.now()
        counts = tasks.aggregate(
            total=Count("id"),
            pending=Count("id", filter=Q(status=Task.Status.PENDING)),
            in_progress=Count("id", filter=Q(status=Task.Status.IN_PROGRESS)),
            completed=Count("id", filter=Q(status=Task.Status.COMPLETED)),
            high_priority=Count("id", filter=Q(priority=Task.Priority.HIGH)),
            overdue=Count("id", filter=Q(due_date__lt=now) & ~Q(status=Task.Status.COMPLETED)),
        )
        total = counts["total"]
        counts["progress_percentage"] = round((counts["completed"] / total * 100), 1) if total else 0

        priority_distribution = {choice: tasks.filter(priority=choice).count() for choice, _ in Task.Priority.choices}
        category_distribution = {choice: tasks.filter(category=choice).count() for choice, _ in Task.Category.choices}
        recent = tasks.order_by("-updated_at")[:5]

        return Response({
            **counts,
            "priority_distribution": priority_distribution,
            "category_distribution": category_distribution,
            "recent_tasks": TaskSerializer(recent, many=True).data,
        })
