from rest_framework import serializers
from .models import Task, TaskComment


class TaskCommentSerializer(serializers.ModelSerializer):
    class Meta:
        model = TaskComment
        fields = ['id', 'content', 'author_email', 'created_at', 'updated_at']
        read_only_fields = ['id', 'created_at', 'updated_at']


class TaskSerializer(serializers.ModelSerializer):
    is_overdue = serializers.ReadOnlyField()
    comments = TaskCommentSerializer(many=True, read_only=True)
    project_name = serializers.CharField(source='project.name', read_only=True)
    organization_name = serializers.CharField(source='project.organization.name', read_only=True)

    class Meta:
        model = Task
        fields = [
            'id', 'title', 'description', 'status', 'assignee_email', 
            'due_date', 'created_at', 'updated_at', 'project', 'project_name',
            'organization_name', 'is_overdue', 'comments'
        ]
        read_only_fields = ['id', 'created_at', 'updated_at', 'is_overdue', 'comments']


class TaskCommentCreateSerializer(serializers.ModelSerializer):
    class Meta:
        model = TaskComment
        fields = ['content', 'author_email']
