import React from 'react';

interface StatusBadgeProps {
  status: string;
  type?: 'project' | 'task';
  className?: string;
}

const StatusBadge: React.FC<StatusBadgeProps> = ({ 
  status, 
  type = 'project',
  className = '' 
}) => {
  const getStatusClasses = () => {
    if (type === 'project') {
      switch (status) {
        case 'ACTIVE':
          return 'status-badge status-active';
        case 'COMPLETED':
          return 'status-badge status-completed';
        case 'ON_HOLD':
          return 'status-badge status-on-hold';
        case 'CANCELLED':
          return 'status-badge status-cancelled';
        default:
          return 'status-badge bg-gray-100 text-gray-800';
      }
    } else {
      switch (status) {
        case 'TODO':
          return 'status-badge task-status-todo';
        case 'IN_PROGRESS':
          return 'status-badge task-status-in-progress';
        case 'DONE':
          return 'status-badge task-status-done';
        case 'CANCELLED':
          return 'status-badge status-cancelled';
        default:
          return 'status-badge bg-gray-100 text-gray-800';
      }
    }
  };

  const getStatusText = () => {
    if (type === 'project') {
      switch (status) {
        case 'ACTIVE':
          return 'Active';
        case 'COMPLETED':
          return 'Completed';
        case 'ON_HOLD':
          return 'On Hold';
        case 'CANCELLED':
          return 'Cancelled';
        default:
          return status;
      }
    } else {
      switch (status) {
        case 'TODO':
          return 'To Do';
        case 'IN_PROGRESS':
          return 'In Progress';
        case 'DONE':
          return 'Done';
        case 'CANCELLED':
          return 'Cancelled';
        default:
          return status;
      }
    }
  };

  return (
    <span className={`${getStatusClasses()} ${className}`}>
      {getStatusText()}
    </span>
  );
};

export default StatusBadge;
