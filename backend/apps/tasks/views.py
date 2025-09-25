from rest_framework import viewsets, filters, status
from rest_framework.decorators import action
from rest_framework.response import Response
from django_filters.rest_framework import DjangoFilterBackend
from rest_framework.permissions import AllowAny
from .models import Task, TaskComment
from .serializers import TaskSerializer, TaskCommentSerializer, TaskCommentCreateSerializer


class TaskViewSet(viewsets.ModelViewSet):
    """
    ViewSet for managing tasks.
    """
    queryset = Task.objects.all()
    serializer_class = TaskSerializer
    permission_classes = [AllowAny]  # For demo purposes
    filter_backends = [DjangoFilterBackend, filters.SearchFilter, filters.OrderingFilter]
    filterset_fields = ['project', 'status', 'assignee_email']
    search_fields = ['title', 'description']
    ordering_fields = ['title', 'created_at', 'due_date', 'status']
    ordering = ['-created_at']

    @action(detail=True, methods=['post'])
    def add_comment(self, request, pk=None):
        """Add a comment to a task."""
        task = self.get_object()
        serializer = TaskCommentCreateSerializer(data=request.data)
        if serializer.is_valid():
            comment = serializer.save(task=task)
            return Response(
                TaskCommentSerializer(comment).data, 
                status=status.HTTP_201_CREATED
            )
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


class TaskCommentViewSet(viewsets.ModelViewSet):
    """
    ViewSet for managing task comments.
    """
    queryset = TaskComment.objects.all()
    serializer_class = TaskCommentSerializer
    permission_classes = [AllowAny]  # For demo purposes
    filter_backends = [DjangoFilterBackend, filters.OrderingFilter]
    filterset_fields = ['task', 'author_email']
    ordering_fields = ['created_at']
    ordering = ['created_at']
