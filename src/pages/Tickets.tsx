import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import {
  Box,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Chip,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  CircularProgress,
  Alert,
  IconButton,
} from '@mui/material';
import { Check as CheckIcon, Close as CloseIcon, Add as AddIcon } from '@mui/icons-material';
import { useAuthStore } from '../store/authStore';
import { ticketService } from '../services/ticketService';
import { taskService } from '../services/taskService';
import { STATUS_COLORS, USER_ROLES } from '../constants';
import { Ticket } from '../types';

const Tickets: React.FC = () => {
  const { user } = useAuthStore();
  const queryClient = useQueryClient();
  const [open, setOpen] = useState(false);
  const [taskId, setTaskId] = useState('');
  const [resolutionNotes, setResolutionNotes] = useState('');

  const { data: tickets, isLoading } = useQuery({
    queryKey: ['tickets'],
    queryFn: () => ticketService.getTickets(),
  });

  const { data: myTasks } = useQuery({
    queryKey: ['my-tasks'],
    queryFn: () => taskService.getTasks({ assignedTo: user?.id, status: 'in-progress' }),
    enabled: user?.role === USER_ROLES.USER,
  });

  const createMutation = useMutation({
    mutationFn: (data: { taskId: string; resolutionNotes: string }) =>
      ticketService.createTicket(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['tickets'] });
      queryClient.invalidateQueries({ queryKey: ['tasks'] });
      setOpen(false);
      setTaskId('');
      setResolutionNotes('');
    },
  });

  const verifyMutation = useMutation({
    mutationFn: (id: string) => ticketService.verifyTicket(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['tickets'] });
    },
  });

  const rejectMutation = useMutation({
    mutationFn: (id: string) => ticketService.rejectTicket(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['tickets'] });
    },
  });

  const handleSubmit = () => {
    if (taskId && resolutionNotes) {
      createMutation.mutate({ taskId, resolutionNotes });
    }
  };

  const canVerify = user?.role === USER_ROLES.ADMIN || user?.role === USER_ROLES.MODERATOR;

  if (isLoading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="400px">
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Typography variant="h4">Tickets</Typography>
        {user?.role === USER_ROLES.USER && (
          <Button variant="contained" startIcon={<AddIcon />} onClick={() => setOpen(true)}>
            Resolve Task
          </Button>
        )}
      </Box>

      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Task</TableCell>
              <TableCell>Resolved By</TableCell>
              <TableCell>Resolution Notes</TableCell>
              <TableCell>Status</TableCell>
              <TableCell>Resolved At</TableCell>
              {canVerify && <TableCell>Actions</TableCell>}
            </TableRow>
          </TableHead>
          <TableBody>
            {tickets?.data?.map((ticket) => (
              <TableRow key={ticket.id}>
                <TableCell>
                  {typeof ticket.taskId === 'object' ? ticket.taskId.title : '-'}
                </TableCell>
                <TableCell>
                  {typeof ticket.resolvedBy === 'object' ? ticket.resolvedBy.name : '-'}
                </TableCell>
                <TableCell>{ticket.resolutionNotes}</TableCell>
                <TableCell>
                  <Chip
                    label={ticket.verificationStatus}
                    color={STATUS_COLORS[ticket.verificationStatus] as any}
                    size="small"
                  />
                </TableCell>
                <TableCell>
                  {new Date(ticket.resolvedAt).toLocaleString()}
                </TableCell>
                {canVerify && ticket.verificationStatus === 'pending' && (
                  <TableCell>
                    <IconButton
                      color="success"
                      onClick={() => verifyMutation.mutate(ticket.id)}
                      disabled={verifyMutation.isPending}
                    >
                      <CheckIcon />
                    </IconButton>
                    <IconButton
                      color="error"
                      onClick={() => rejectMutation.mutate(ticket.id)}
                      disabled={rejectMutation.isPending}
                    >
                      <CloseIcon />
                    </IconButton>
                  </TableCell>
                )}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      <Dialog open={open} onClose={() => setOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Resolve Task</DialogTitle>
        <DialogContent>
          <Box sx={{ mb: 2 }}>
            <Typography variant="body2" color="text.secondary" gutterBottom>
              Select Task
            </Typography>
            <select
              value={taskId}
              onChange={(e) => setTaskId(e.target.value)}
              style={{ width: '100%', padding: '8px', marginTop: '8px' }}
            >
              <option value="">Select a task</option>
              {myTasks?.data?.map((task) => (
                <option key={task.id} value={task.id}>
                  {task.title}
                </option>
              ))}
            </select>
          </Box>
          <TextField
            margin="dense"
            label="Resolution Notes"
            fullWidth
            multiline
            rows={4}
            variant="outlined"
            value={resolutionNotes}
            onChange={(e) => setResolutionNotes(e.target.value)}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpen(false)}>Cancel</Button>
          <Button
            onClick={handleSubmit}
            variant="contained"
            disabled={!taskId || !resolutionNotes || createMutation.isPending}
          >
            {createMutation.isPending ? <CircularProgress size={24} /> : 'Submit'}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default Tickets;

