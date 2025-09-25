from rest_framework import serializers
from .models import Project


class ProjectSerializer(serializers.ModelSerializer):
    task_count = serializers.ReadOnlyField()
    completed_tasks = serializers.ReadOnlyField()
    completion_rate = serializers.ReadOnlyField()
    organization_name = serializers.CharField(source='organization.name', read_only=True)

    class Meta:
        model = Project
        fields = [
            'id', 'name', 'description', 'status', 'due_date', 
            'created_at', 'updated_at', 'organization', 'organization_name',
            'task_count', 'completed_tasks', 'completion_rate'
        ]
        read_only_fields = ['id', 'created_at', 'updated_at', 'task_count', 'completed_tasks', 'completion_rate']
