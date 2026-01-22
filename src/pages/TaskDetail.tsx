import { useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import {
  Box,
  Typography,
  Paper,
  CircularProgress,
  Alert,
  Chip,
} from '@mui/material';
import { taskService } from '../services/taskService';
import { STATUS_COLORS, PRIORITY_COLORS } from '../constants';

const TaskDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();

  const { data, isLoading, error } = useQuery({
    queryKey: ['task', id],
    queryFn: () => (id ? taskService.getTask(id) : null),
    enabled: !!id,
  });

  if (isLoading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="400px">
        <CircularProgress />
      </Box>
    );
  }

  if (error || !data?.data) {
    return <Alert severity="error">Failed to load task</Alert>;
  }

  const task = data.data;

  return (
    <Box>
      <Paper sx={{ p: 3 }}>
        <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
          <Typography variant="h4">{task.title}</Typography>
          <Box display="flex" gap={1}>
            <Chip
              label={task.status}
              color={STATUS_COLORS[task.status] as any}
            />
            <Chip
              label={task.priority}
              color={PRIORITY_COLORS[task.priority] as any}
            />
          </Box>
        </Box>
        <Typography variant="body1" color="text.secondary" paragraph>
          {task.description || 'No description'}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Project: {typeof task.projectId === 'object' ? task.projectId.title : '-'}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Assigned to: {typeof task.assignedTo === 'object' ? task.assignedTo.name : '-'}
        </Typography>
        {task.dueDate && (
          <Typography variant="body2" color="text.secondary">
            Due Date: {new Date(task.dueDate).toLocaleDateString()}
          </Typography>
        )}
      </Paper>
    </Box>
  );
};

export default TaskDetail;

