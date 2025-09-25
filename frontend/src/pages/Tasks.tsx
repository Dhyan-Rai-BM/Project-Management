import React, { useState } from 'react';
import { useQuery, useMutation } from '@apollo/client';
import { GET_ALL_TASKS, GET_ALL_PROJECTS } from '../graphql/queries';
import { CREATE_TASK } from '../graphql/mutations';
import { Task, CreateTaskInput } from '../types';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';
import StatusBadge from '../components/StatusBadge';

const Tasks: React.FC = () => {
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState<CreateTaskInput>({
    projectId: '',
    title: '',
    description: '',
    status: 'TODO',
    assigneeEmail: ''
  });

  const { loading: tasksLoading, error: tasksError, data: tasksData, refetch: refetchTasks } = useQuery(GET_ALL_TASKS);
  const { loading: projectsLoading, error: projectsError, data: projectsData } = useQuery(GET_ALL_PROJECTS);
  const [createTask, { loading: creating }] = useMutation(CREATE_TASK);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await createTask({
        variables: formData
      });
      setFormData({
        projectId: '',
        title: '',
        description: '',
        status: 'TODO',
        assigneeEmail: ''
      });
      setShowForm(false);
      refetchTasks();
    } catch (err) {
      console.error('Error creating task:', err);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  if (tasksLoading || projectsLoading) return <LoadingSpinner size="lg" className="mt-8" />;
  if (tasksError) return <ErrorMessage message={tasksError.message} className="mt-8" />;
  if (projectsError) return <ErrorMessage message={projectsError.message} className="mt-8" />;

  const tasks: Task[] = tasksData?.allTasks || [];
  const projects = projectsData?.allProjects || [];

  return (
    <div className="px-4 py-6 sm:px-0">
      <div className="mb-8 flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Tasks</h1>
          <p className="mt-2 text-gray-600">
            Manage your tasks and track progress
          </p>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          className="btn-primary"
        >
          {showForm ? 'Cancel' : 'Add Task'}
        </button>
      </div>

      {showForm && (
        <div className="card p-6 mb-8">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">
            Create New Task
          </h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="projectId" className="block text-sm font-medium text-gray-700">
                Project
              </label>
              <select
                id="projectId"
                name="projectId"
                value={formData.projectId}
                onChange={handleInputChange}
                required
                className="input-field mt-1"
              >
                <option value="">Select a project</option>
                {projects.map((project) => (
                  <option key={project.id} value={project.id}>
                    {project.name} ({project.organizationName})
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="title" className="block text-sm font-medium text-gray-700">
                Task Title
              </label>
              <input
                type="text"
                id="title"
                name="title"
                value={formData.title}
                onChange={handleInputChange}
                required
                className="input-field mt-1"
                placeholder="Enter task title"
              />
            </div>
            <div>
              <label htmlFor="description" className="block text-sm font-medium text-gray-700">
                Description
              </label>
              <textarea
                id="description"
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                rows={3}
                className="input-field mt-1"
                placeholder="Enter task description"
              />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="status" className="block text-sm font-medium text-gray-700">
                  Status
                </label>
                <select
                  id="status"
                  name="status"
                  value={formData.status}
                  onChange={handleInputChange}
                  className="input-field mt-1"
                >
                  <option value="TODO">To Do</option>
                  <option value="IN_PROGRESS">In Progress</option>
                  <option value="DONE">Done</option>
                  <option value="CANCELLED">Cancelled</option>
                </select>
              </div>
              <div>
                <label htmlFor="assigneeEmail" className="block text-sm font-medium text-gray-700">
                  Assignee Email
                </label>
                <input
                  type="email"
                  id="assigneeEmail"
                  name="assigneeEmail"
                  value={formData.assigneeEmail}
                  onChange={handleInputChange}
                  className="input-field mt-1"
                  placeholder="Enter assignee email"
                />
              </div>
            </div>
            <div>
              <label htmlFor="dueDate" className="block text-sm font-medium text-gray-700">
                Due Date (Optional)
              </label>
              <input
                type="datetime-local"
                id="dueDate"
                name="dueDate"
                value={formData.dueDate || ''}
                onChange={handleInputChange}
                className="input-field mt-1"
              />
            </div>
            <div className="flex space-x-3">
              <button
                type="submit"
                disabled={creating}
                className="btn-primary disabled:opacity-50"
              >
                {creating ? 'Creating...' : 'Create Task'}
              </button>
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="btn-secondary"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {tasks.map((task) => (
          <div key={task.id} className="card p-6">
            <div className="flex items-start justify-between mb-3">
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {task.title}
                </h3>
                <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                  {task.description || 'No description provided'}
                </p>
                <div className="flex items-center justify-between mb-3">
                  <StatusBadge status={task.status} type="task" />
                  {task.isOverdue && (
                    <span className="text-xs text-red-600 font-medium">
                      Overdue
                    </span>
                  )}
                </div>
              </div>
            </div>
            
            <div className="space-y-2 text-sm text-gray-600">
              <div className="flex justify-between">
                <span>Project:</span>
                <span className="font-medium">{task.projectName}</span>
              </div>
              <div className="flex justify-between">
                <span>Organization:</span>
                <span className="font-medium">{task.organizationName}</span>
              </div>
              {task.assigneeEmail && (
                <div className="flex justify-between">
                  <span>Assignee:</span>
                  <span className="font-medium">{task.assigneeEmail}</span>
                </div>
              )}
              {task.dueDate && (
                <div className="flex justify-between">
                  <span>Due:</span>
                  <span className="font-medium">
                    {new Date(task.dueDate).toLocaleDateString()}
                  </span>
                </div>
              )}
              <div className="flex justify-between">
                <span>Comments:</span>
                <span className="font-medium">{task.comments.length}</span>
              </div>
            </div>

            {task.comments.length > 0 && (
              <div className="mt-4 pt-4 border-t border-gray-200">
                <h4 className="text-sm font-medium text-gray-900 mb-2">
                  Recent Comments
                </h4>
                <div className="space-y-2">
                  {task.comments.slice(0, 2).map((comment) => (
                    <div key={comment.id} className="text-xs text-gray-600">
                      <div className="flex justify-between">
                        <span className="font-medium">{comment.authorEmail}</span>
                        <span>{new Date(comment.createdAt).toLocaleDateString()}</span>
                      </div>
                      <p className="mt-1">{comment.content}</p>
                    </div>
                  ))}
                  {task.comments.length > 2 && (
                    <p className="text-xs text-gray-500">
                      +{task.comments.length - 2} more comments
                    </p>
                  )}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {tasks.length === 0 && (
        <div className="text-center py-12">
          <div className="mx-auto h-12 w-12 text-gray-400">
            <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
              />
            </svg>
          </div>
          <h3 className="mt-2 text-sm font-medium text-gray-900">No tasks</h3>
          <p className="mt-1 text-sm text-gray-500">
            Get started by creating your first task.
          </p>
        </div>
      )}
    </div>
  );
};

export default Tasks;
