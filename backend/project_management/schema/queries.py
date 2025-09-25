import graphene
from graphene_django.filter import DjangoFilterConnectionField
from .types import OrganizationType, ProjectType, TaskType, TaskCommentType
from apps.organizations.models import Organization
from apps.projects.models import Project
from apps.tasks.models import Task, TaskComment
from datetime import datetime


class Query(graphene.ObjectType):
    # Organizations
    all_organizations = graphene.List(OrganizationType)
    organization = graphene.Field(OrganizationType, slug=graphene.String())

    # Projects
    all_projects = graphene.List(ProjectType)
    projects_by_organization = graphene.List(
        ProjectType, 
        organization_slug=graphene.String(required=True)
    )
    project = graphene.Field(ProjectType, id=graphene.ID())

    # Tasks
    all_tasks = graphene.List(TaskType)
    tasks_by_project = graphene.List(
        TaskType, 
        project_id=graphene.ID(required=True)
    )
    task = graphene.Field(TaskType, id=graphene.ID())

    # Task Comments
    all_task_comments = graphene.List(TaskCommentType)
    task_comments = graphene.List(
        TaskCommentType, 
        task_id=graphene.ID(required=True)
    )

    # Statistics
    project_statistics = graphene.Field(
        'ProjectStatisticsType',
        project_id=graphene.ID(required=True)
    )

    def resolve_all_organizations(self, info):
        return Organization.objects.all()

    def resolve_organization(self, info, slug):
        try:
            return Organization.objects.get(slug=slug)
        except Organization.DoesNotExist:
            return None

    def resolve_all_projects(self, info):
        return Project.objects.all()

    def resolve_projects_by_organization(self, info, organization_slug):
        try:
            organization = Organization.objects.get(slug=organization_slug)
            return Project.objects.filter(organization=organization)
        except Organization.DoesNotExist:
            return []

    def resolve_project(self, info, id):
        try:
            return Project.objects.get(id=id)
        except Project.DoesNotExist:
            return None

    def resolve_all_tasks(self, info):
        return Task.objects.all()

    def resolve_tasks_by_project(self, info, project_id):
        try:
            project = Project.objects.get(id=project_id)
            return Task.objects.filter(project=project)
        except Project.DoesNotExist:
            return []

    def resolve_task(self, info, id):
        try:
            return Task.objects.get(id=id)
        except Task.DoesNotExist:
            return None

    def resolve_all_task_comments(self, info):
        return TaskComment.objects.all()

    def resolve_task_comments(self, info, task_id):
        try:
            task = Task.objects.get(id=task_id)
            return TaskComment.objects.filter(task=task)
        except Task.DoesNotExist:
            return []

    def resolve_project_statistics(self, info, project_id):
        try:
            project = Project.objects.get(id=project_id)
            return ProjectStatistics(
                total_tasks=project.task_count,
                completed_tasks=project.completed_tasks,
                completion_rate=project.completion_rate,
                overdue_tasks=project.tasks.filter(due_date__lt=datetime.now(), status__in=['TODO', 'IN_PROGRESS']).count()
            )
        except Project.DoesNotExist:
            return None


class ProjectStatisticsType(graphene.ObjectType):
    total_tasks = graphene.Int()
    completed_tasks = graphene.Int()
    completion_rate = graphene.Float()
    overdue_tasks = graphene.Int()


class ProjectStatistics:
    def __init__(self, total_tasks, completed_tasks, completion_rate, overdue_tasks):
        self.total_tasks = total_tasks
        self.completed_tasks = completed_tasks
        self.completion_rate = completion_rate
        self.overdue_tasks = overdue_tasks
