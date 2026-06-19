# Generated for TaskFlow Pro's initial schema.
import django.db.models.deletion
from django.conf import settings
from django.db import migrations, models


class Migration(migrations.Migration):
    initial = True
    dependencies = [migrations.swappable_dependency(settings.AUTH_USER_MODEL)]
    operations = [
        migrations.CreateModel(
            name="Task",
            fields=[
                ("id", models.BigAutoField(auto_created=True, primary_key=True, serialize=False, verbose_name="ID")),
                ("title", models.CharField(max_length=180)),
                ("description", models.TextField(blank=True)),
                ("priority", models.CharField(choices=[("low", "Low"), ("medium", "Medium"), ("high", "High")], default="medium", max_length=10)),
                ("status", models.CharField(choices=[("pending", "Pending"), ("in_progress", "In Progress"), ("completed", "Completed")], default="pending", max_length=20)),
                ("category", models.CharField(choices=[("work", "Work"), ("study", "Study"), ("personal", "Personal"), ("other", "Other")], default="personal", max_length=12)),
                ("due_date", models.DateTimeField(blank=True, null=True)),
                ("created_at", models.DateTimeField(auto_now_add=True)),
                ("updated_at", models.DateTimeField(auto_now=True)),
                ("owner", models.ForeignKey(on_delete=django.db.models.deletion.CASCADE, related_name="tasks", to=settings.AUTH_USER_MODEL)),
            ],
            options={"ordering": ["status", "due_date", "-created_at"]},
        ),
        migrations.AddIndex(model_name="task", index=models.Index(fields=["owner", "status"], name="tasks_task_owner_i_a7652b_idx")),
        migrations.AddIndex(model_name="task", index=models.Index(fields=["owner", "due_date"], name="tasks_task_owner_i_f7a04c_idx")),
    ]
