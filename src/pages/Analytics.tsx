import { useQuery } from '@tanstack/react-query';
import {
  Box,
  Typography,
  Grid,
  Card,
  CardContent,
  CircularProgress,
  Alert,
  Paper,
} from '@mui/material';
import {
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import { useAuthStore } from '../store/authStore';
import { analyticsService } from '../services/analyticsService';
import { USER_ROLES } from '../constants';

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042'];

const Analytics: React.FC = () => {
  const { user } = useAuthStore();

  const { data: overview, isLoading: overviewLoading } = useQuery({
    queryKey: ['analytics-overview'],
    queryFn: () => analyticsService.getOverview(),
    enabled: user?.role === USER_ROLES.ADMIN,
  });

  const { data: ticketAnalytics, isLoading: ticketLoading } = useQuery({
    queryKey: ['analytics-tickets'],
    queryFn: () => analyticsService.getTicketAnalytics(),
    enabled: user?.role === USER_ROLES.ADMIN || user?.role === USER_ROLES.MODERATOR,
  });

  if (user?.role === USER_ROLES.ADMIN) {
    if (overviewLoading) {
      return (
        <Box display="flex" justifyContent="center" alignItems="center" minHeight="400px">
          <CircularProgress />
        </Box>
      );
    }

    if (!overview?.data) {
      return <Alert severity="error">Failed to load analytics</Alert>;
    }

    const projectData = [
      { name: 'Active', value: overview.data.projects.active },
      { name: 'Completed', value: overview.data.projects.completed },
    ];

    const taskData = [
      { name: 'Open', value: overview.data.tasks.open },
      { name: 'In Progress', value: overview.data.tasks.inProgress },
      { name: 'Resolved', value: overview.data.tasks.resolved },
    ];

    return (
      <Box>
        <Typography variant="h4" gutterBottom>
          Analytics Dashboard
        </Typography>

        <Grid container spacing={3} sx={{ mt: 2 }}>
          <Grid item xs={12} md={6}>
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  Projects Status
                </Typography>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={projectData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {projectData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} md={6}>
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  Tasks Distribution
                </Typography>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={taskData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="value" fill="#8884d8" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        {ticketAnalytics?.data && (
          <Paper sx={{ p: 3, mt: 3 }}>
            <Typography variant="h6" gutterBottom>
              Ticket Statistics
            </Typography>
            <Grid container spacing={2}>
              <Grid item xs={12} sm={4}>
                <Typography variant="body2" color="text.secondary">
                  Total Tickets
                </Typography>
                <Typography variant="h5">
                  {ticketAnalytics.data.verificationStatus.total}
                </Typography>
              </Grid>
              <Grid item xs={12} sm={4}>
                <Typography variant="body2" color="text.secondary">
                  Verified
                </Typography>
                <Typography variant="h5">
                  {ticketAnalytics.data.verificationStatus.verified}
                </Typography>
              </Grid>
              <Grid item xs={12} sm={4}>
                <Typography variant="body2" color="text.secondary">
                  Pending
                </Typography>
                <Typography variant="h5">
                  {ticketAnalytics.data.verificationStatus.pending}
                </Typography>
              </Grid>
            </Grid>
          </Paper>
        )}
      </Box>
    );
  }

  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Analytics
      </Typography>
      <Alert severity="info">Analytics features are available for Admin and Moderator roles.</Alert>
    </Box>
  );
};

export default Analytics;

