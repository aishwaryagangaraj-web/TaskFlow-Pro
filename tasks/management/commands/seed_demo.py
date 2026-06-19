from datetime import timedelta

from django.contrib.auth.models import User
from django.core.management.base import BaseCommand
from django.utils import timezone

from tasks.models import Task


class Command(BaseCommand):
    help = "Create a demo user and sample tasks (safe to run more than once)."

    def add_arguments(self, parser):
        parser.add_argument("--username", default="demo")
        parser.add_argument("--password", default="DemoPass123!")

    def handle(self, *args, **options):
        user, created = User.objects.get_or_create(
            username=options["username"],
            defaults={"email": "demo@taskflow.local", "first_name": "Demo"},
        )
        if created:
            user.set_password(options["password"])
            user.save()

        samples = [
            ("Prepare project presentation", "Create slides and rehearse the product demo.", "high", "in_progress", "work", 2),
            ("Complete Django REST course", "Finish authentication and testing modules.", "medium", "pending", "study", 5),
            ("Weekly planning review", "Review goals and plan the next seven days.", "low", "completed", "personal", -1),
            ("Submit monthly report", "Send the finalized metrics to the team.", "high", "pending", "work", -2),
            ("Organize reference notes", "Tag and archive useful project notes.", "low", "pending", "other", 8),
        ]
        for title, description, priority, task_status, category, days in samples:
            Task.objects.get_or_create(
                owner=user,
                title=title,
                defaults={
                    "description": description,
                    "priority": priority,
                    "status": task_status,
                    "category": category,
                    "due_date": timezone.now() + timedelta(days=days),
                },
            )
        self.stdout.write(self.style.SUCCESS(
            f"Demo data ready. Login with {user.username} / {options['password']}"
        ))
