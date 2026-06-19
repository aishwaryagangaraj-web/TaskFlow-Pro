from rest_framework.permissions import BasePermission


class IsTaskOwner(BasePermission):
    """Object-level guard that prevents access to another user's tasks."""

    def has_object_permission(self, request, view, obj):
        return obj.owner_id == request.user.id
