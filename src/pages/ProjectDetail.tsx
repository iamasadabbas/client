import { useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import {
  Box,
  Typography,
  Paper,
  CircularProgress,
  Alert,
  Chip,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from '@mui/material';
import { projectService } from '../services/projectService';
import { STATUS_COLORS } from '../constants';

const ProjectDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();

  const { data, isLoading, error } = useQuery({
    queryKey: ['project', id],
    queryFn: () => (id ? projectService.getProject(id) : null),
    enabled: !!id,
  });

  const { data: tasksData } = useQuery({
    queryKey: ['project-tasks', id],
    queryFn: () => (id ? projectService.getProjectTasks(id) : null),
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
    return <Alert severity="error">Failed to load project</Alert>;
  }

  const project = data.data;

  return (
    <Box>
      <Paper sx={{ p: 3, mb: 3 }}>
        <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
          <Typography variant="h4">{project.title}</Typography>
          <Chip
            label={project.status}
            color={STATUS_COLORS[project.status] as any}
          />
        </Box>
        <Typography variant="body1" color="text.secondary">
          {project.description || 'No description'}
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
          Created by: {typeof project.createdBy === 'object' ? project.createdBy.name : '-'}
        </Typography>
      </Paper>

      <Typography variant="h5" gutterBottom>
        Tasks
      </Typography>
      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Title</TableCell>
              <TableCell>Assigned To</TableCell>
              <TableCell>Status</TableCell>
              <TableCell>Priority</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {tasksData?.data?.map((task: any) => (
              <TableRow key={task.id}>
                <TableCell>{task.title}</TableCell>
                <TableCell>
                  {typeof task.assignedTo === 'object' ? task.assignedTo.name : '-'}
                </TableCell>
                <TableCell>
                  <Chip label={task.status} size="small" />
                </TableCell>
                <TableCell>
                  <Chip label={task.priority} size="small" />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
};

export default ProjectDetail;

