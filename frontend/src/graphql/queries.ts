import { gql } from '@apollo/client';

export const GET_ALL_ORGANIZATIONS = gql`
  query GetAllOrganizations {
    allOrganizations {
      id
      name
      slug
      contactEmail
      createdAt
      updatedAt
    }
  }
`;

export const GET_ORGANIZATION_BY_SLUG = gql`
  query GetOrganizationBySlug($slug: String!) {
    organization(slug: $slug) {
      id
      name
      slug
      contactEmail
      createdAt
      updatedAt
    }
  }
`;

export const GET_ALL_PROJECTS = gql`
  query GetAllProjects {
    allProjects {
      id
      name
      description
      status
      dueDate
      createdAt
      updatedAt
      organization {
        id
        name
        slug
      }
      organizationName
      taskCount
      completedTasks
      completionRate
    }
  }
`;

export const GET_PROJECTS_BY_ORGANIZATION = gql`
  query GetProjectsByOrganization($organizationSlug: String!) {
    projectsByOrganization(organizationSlug: $organizationSlug) {
      id
      name
      description
      status
      dueDate
      createdAt
      updatedAt
      organization {
        id
        name
        slug
      }
      organizationName
      taskCount
      completedTasks
      completionRate
    }
  }
`;

export const GET_PROJECT = gql`
  query GetProject($id: ID!) {
    project(id: $id) {
      id
      name
      description
      status
      dueDate
      createdAt
      updatedAt
      organization {
        id
        name
        slug
      }
      organizationName
      taskCount
      completedTasks
      completionRate
    }
  }
`;

export const GET_ALL_TASKS = gql`
  query GetAllTasks {
    allTasks {
      id
      title
      description
      status
      assigneeEmail
      dueDate
      createdAt
      updatedAt
      project {
        id
        name
      }
      projectName
      organizationName
      isOverdue
      comments {
        id
        content
        authorEmail
        createdAt
      }
    }
  }
`;

export const GET_TASKS_BY_PROJECT = gql`
  query GetTasksByProject($projectId: ID!) {
    tasksByProject(projectId: $projectId) {
      id
      title
      description
      status
      assigneeEmail
      dueDate
      createdAt
      updatedAt
      project {
        id
        name
      }
      projectName
      organizationName
      isOverdue
      comments {
        id
        content
        authorEmail
        createdAt
      }
    }
  }
`;

export const GET_TASK = gql`
  query GetTask($id: ID!) {
    task(id: $id) {
      id
      title
      description
      status
      assigneeEmail
      dueDate
      createdAt
      updatedAt
      project {
        id
        name
      }
      projectName
      organizationName
      isOverdue
      comments {
        id
        content
        authorEmail
        createdAt
      }
    }
  }
`;

export const GET_PROJECT_STATISTICS = gql`
  query GetProjectStatistics($projectId: ID!) {
    projectStatistics(projectId: $projectId) {
      totalTasks
      completedTasks
      completionRate
      overdueTasks
    }
  }
`;
