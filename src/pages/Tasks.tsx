import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import {
  Box,
  Typography,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Chip,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  CircularProgress,
  Alert,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
} from '@mui/material';
import { Add as AddIcon, Edit as EditIcon, Delete as DeleteIcon } from '@mui/icons-material';
import { useAuthStore } from '../store/authStore';
import { taskService } from '../services/taskService';
import { projectService } from '../services/projectService';
import { userService } from '../services/userService';
import { TASK_STATUS, TASK_PRIORITY, STATUS_COLORS, PRIORITY_COLORS, USER_ROLES } from '../constants';
import { Task } from '../types';

const Tasks: React.FC = () => {
  const { user } = useAuthStore();
  const queryClient = useQueryClient();
  const [open, setOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [projectId, setProjectId] = useState('');
  const [assignedTo, setAssignedTo] = useState('');
  const [priority, setPriority] = useState('medium');
  const [dueDate, setDueDate] = useState('');

  const { data: tasks, isLoading: tasksLoading } = useQuery({
    queryKey: ['tasks'],
    queryFn: () => taskService.getTasks(),
  });

  const { data: projects } = useQuery({
    queryKey: ['projects'],
    queryFn: () => projectService.getProjects(),
    enabled: user?.role === USER_ROLES.ADMIN || user?.role === USER_ROLES.MODERATOR,
  });

  const { data: users } = useQuery({
    queryKey: ['users'],
    queryFn: () => userService.getUsers(),
    enabled: user?.role === USER_ROLES.ADMIN || user?.role === USER_ROLES.MODERATOR,
  });

  const createMutation = useMutation({
    mutationFn: (data: any) => taskService.createTask(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['tasks'] });
      setOpen(false);
      resetForm();
    },
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<Task> }) =>
      taskService.updateTask(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['tasks'] });
      setOpen(false);
      resetForm();
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => taskService.deleteTask(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['tasks'] });
    },
  });

  const statusMutation = useMutation({
    mutationFn: ({ id, status }: { id: string; status: string }) =>
      taskService.updateTaskStatus(id, status),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['tasks'] });
    },
  });

  const resetForm = () => {
    setTitle('');
    setDescription('');
    setProjectId('');
    setAssignedTo('');
    setPriority('medium');
    setDueDate('');
    setEditingTask(null);
  };

  const handleOpen = (task?: Task) => {
    if (task) {
      setEditingTask(task);
      setTitle(task.title);
      setDescription(task.description || '');
      const pid = typeof task.projectId === 'string' ? task.projectId : (task.projectId as any)?.id || '';
      const aid = typeof task.assignedTo === 'string' ? task.assignedTo : (task.assignedTo as any)?.id || '';
      setProjectId(pid);
      setAssignedTo(aid);
      setPriority(task.priority);
      setDueDate(task.dueDate || '');
    } else {
      resetForm();
    }
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    resetForm();
  };

  const handleSubmit = () => {
    if (editingTask) {
      updateMutation.mutate({
        id: editingTask.id,
        data: { title, description, priority, dueDate: dueDate || undefined },
      });
    } else {
      // Validate required fields for new task
      if (projectId === '' || assignedTo === '') {
        alert('Please select both Project and Assign To');
        return;
      }
      if (!title.trim()) {
        alert('Please enter a task title');
        return;
      }
      // Debug: Log the values being sent
      console.log('Creating task with:', {
        title: title.trim(),
        projectId,
        assignedTo,
        priority,
      });
      
      // Ensure we're sending IDs, not names
      if (!projectId || projectId.length !== 24) {
        alert('Invalid project ID. Please select a project again.');
        return;
      }
      if (!assignedTo || assignedTo.length !== 24) {
        alert('Invalid user ID. Please select a user again.');
        return;
      }

      createMutation.mutate({ 
        title: title.trim(), 
        description: description.trim(), 
        projectId: projectId.trim(), 
        assignedTo: assignedTo.trim(), 
        priority, 
        dueDate: dueDate || undefined 
      });
    }
  };

  const canManageTasks = user?.role === USER_ROLES.ADMIN || user?.role === USER_ROLES.MODERATOR;

  if (tasksLoading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="400px">
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Typography variant="h4">Tasks</Typography>
        {canManageTasks && (
          <Button variant="contained" startIcon={<AddIcon />} onClick={() => handleOpen()}>
            New Task
          </Button>
        )}
      </Box>

      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Title</TableCell>
              <TableCell>Project</TableCell>
              <TableCell>Assigned To</TableCell>
              <TableCell>Status</TableCell>
              <TableCell>Priority</TableCell>
              <TableCell>Due Date</TableCell>
              <TableCell>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {tasks?.data?.map((task) => (
              <TableRow key={task.id}>
                <TableCell>{task.title}</TableCell>
                <TableCell>
                  {typeof task.projectId === 'object' ? task.projectId.title : '-'}
                </TableCell>
                <TableCell>
                  {typeof task.assignedTo === 'object' ? task.assignedTo.name : '-'}
                </TableCell>
                <TableCell>
                  <Chip
                    label={task.status}
                    color={STATUS_COLORS[task.status] as any}
                    size="small"
                  />
                </TableCell>
                <TableCell>
                  <Chip
                    label={task.priority}
                    color={PRIORITY_COLORS[task.priority] as any}
                    size="small"
                  />
                </TableCell>
                <TableCell>{task.dueDate ? new Date(task.dueDate).toLocaleDateString() : '-'}</TableCell>
                <TableCell>
                  {canManageTasks && (
                    <>
                      <IconButton size="small" onClick={() => handleOpen(task)}>
                        <EditIcon />
                      </IconButton>
                      <IconButton size="small" onClick={() => deleteMutation.mutate(task.id)}>
                        <DeleteIcon />
                      </IconButton>
                    </>
                  )}
                  {(user?.id === (typeof task.assignedTo === 'object' ? task.assignedTo.id : task.assignedTo) ||
                    canManageTasks) && (
                    <Select
                      size="small"
                      value={task.status}
                      onChange={(e) =>
                        statusMutation.mutate({ id: task.id, status: e.target.value })
                      }
                      sx={{ minWidth: 120, ml: 1 }}
                    >
                      <MenuItem value={TASK_STATUS.OPEN}>Open</MenuItem>
                      <MenuItem value={TASK_STATUS.IN_PROGRESS}>In Progress</MenuItem>
                      <MenuItem value={TASK_STATUS.RESOLVED}>Resolved</MenuItem>
                    </Select>
                  )}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
        <DialogTitle>{editingTask ? 'Edit Task' : 'Create New Task'}</DialogTitle>
        <DialogContent>
          <TextField
            autoFocus
            margin="dense"
            label="Title"
            fullWidth
            variant="outlined"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            sx={{ mb: 2 }}
          />
          <TextField
            margin="dense"
            label="Description"
            fullWidth
            multiline
            rows={4}
            variant="outlined"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            sx={{ mb: 2 }}
          />
          {canManageTasks && (
            <>
              <Box sx={{ mb: 2 }}>
                <Typography variant="body2" color="text.secondary" gutterBottom>
                  Project <span style={{ color: 'red' }}>*</span>
                </Typography>
                <select
                  value={projectId}
                  onChange={(e) => {
                    const selectedValue = e.target.value;
                    console.log('Project selected - value:', selectedValue);
                    console.log('Available projects:', projects?.data);
                    setProjectId(selectedValue);
                  }}
                  disabled={!!editingTask}
                  style={{
                    width: '100%',
                    padding: '10px',
                    marginTop: '8px',
                    border: '1px solid #ccc',
                    borderRadius: '4px',
                    fontSize: '16px',
                    fontFamily: 'inherit',
                  }}
                >
                  <option value="">Select a project</option>
                  {projects?.data && projects.data.length > 0 && projects.data.map((project) => {
                    // Handle both id and _id from API
                    const projectIdValue = project.id || project._id || '';
                    const projectTitle = project.title || '';
                    console.log('Rendering project option:', { 
                      id: projectIdValue, 
                      _id: project._id,
                      title: projectTitle,
                      fullProject: project 
                    });
                    if (!projectIdValue) {
                      console.error('Project missing ID:', project);
                      return null;
                    }
                    return (
                      <option key={projectIdValue} value={String(projectIdValue)}>
                        {projectTitle}
                      </option>
                    );
                  })}
                </select>
              </Box>
              <Box sx={{ mb: 2 }}>
                <Typography variant="body2" color="text.secondary" gutterBottom>
                  Assign To <span style={{ color: 'red' }}>*</span>
                </Typography>
                <select
                  value={assignedTo}
                  onChange={(e) => {
                    const selectedValue = e.target.value;
                    console.log('User selected - value:', selectedValue);
                    console.log('Available users:', users?.data);
                    setAssignedTo(selectedValue);
                  }}
                  style={{
                    width: '100%',
                    padding: '10px',
                    marginTop: '8px',
                    border: '1px solid #ccc',
                    borderRadius: '4px',
                    fontSize: '16px',
                    fontFamily: 'inherit',
                  }}
                >
                  <option value="">Select a user</option>
                  {users?.data && users.data.length > 0 && users.data.map((u) => {
                    // Handle both id and _id from API
                    const userIdValue = u.id || u._id || '';
                    const userName = u.name || '';
                    console.log('Rendering user option:', { 
                      id: userIdValue, 
                      _id: u._id,
                      name: userName,
                      fullUser: u 
                    });
                    if (!userIdValue) {
                      console.error('User missing ID:', u);
                      return null;
                    }
                    return (
                      <option key={userIdValue} value={String(userIdValue)}>
                        {userName}
                      </option>
                    );
                  })}
                </select>
              </Box>
            </>
          )}
          <FormControl fullWidth margin="dense" sx={{ mb: 2 }}>
            <InputLabel>Priority</InputLabel>
            <Select value={priority} onChange={(e) => setPriority(e.target.value)} label="Priority">
              <MenuItem value={TASK_PRIORITY.LOW}>Low</MenuItem>
              <MenuItem value={TASK_PRIORITY.MEDIUM}>Medium</MenuItem>
              <MenuItem value={TASK_PRIORITY.HIGH}>High</MenuItem>
            </Select>
          </FormControl>
          <TextField
            margin="dense"
            label="Due Date"
            type="date"
            fullWidth
            variant="outlined"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
            InputLabelProps={{ shrink: true }}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose}>Cancel</Button>
          <Button
            onClick={handleSubmit}
            variant="contained"
            disabled={
              !title.trim() || 
              (!editingTask && (projectId === '' || assignedTo === '')) ||
              createMutation.isPending || 
              updateMutation.isPending
            }
          >
            {createMutation.isPending || updateMutation.isPending ? (
              <CircularProgress size={24} />
            ) : editingTask ? (
              'Update'
            ) : (
              'Create'
            )}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default Tasks;

