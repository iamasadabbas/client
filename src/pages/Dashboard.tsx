import { useQuery } from '@tanstack/react-query';
import { Box, Typography, Grid, Card, CardContent, CircularProgress, Alert } from '@mui/material';
import { useAuthStore } from '../store/authStore';
import { analyticsService } from '../services/analyticsService';
import { taskService } from '../services/taskService';
import { projectService } from '../services/projectService';
import { USER_ROLES } from '../constants';

const Dashboard: React.FC = () => {
  const { user } = useAuthStore();

  const { data: analytics, isLoading: analyticsLoading } = useQuery({
    queryKey: ['analytics-overview'],
    queryFn: () => analyticsService.getOverview(),
    enabled: user?.role === USER_ROLES.ADMIN,
  });

  const { data: tasksData, isLoading: tasksLoading } = useQuery({
    queryKey: ['my-tasks'],
    queryFn: () => taskService.getTasks({ assignedTo: user?.id }),
    enabled: !!user,
  });

  const { data: projectsData, isLoading: projectsLoading } = useQuery({
    queryKey: ['my-projects'],
    queryFn: () => projectService.getProjects(),
    enabled: !!user,
  });

  if (tasksLoading || projectsLoading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="400px">
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Dashboard
      </Typography>
      <Typography variant="body1" color="text.secondary" gutterBottom>
        Welcome back, {user?.name}!
      </Typography>

      {user?.role === USER_ROLES.ADMIN && (
        <Box sx={{ mt: 3 }}>
          {analyticsLoading ? (
            <CircularProgress />
          ) : analytics?.data ? (
            <Grid container spacing={3}>
              <Grid item xs={12} sm={6} md={3}>
                <Card>
                  <CardContent>
                    <Typography color="text.secondary" gutterBottom>
                      Total Projects
                    </Typography>
                    <Typography variant="h4">
                      {analytics.data.projects.total}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
              <Grid item xs={12} sm={6} md={3}>
                <Card>
                  <CardContent>
                    <Typography color="text.secondary" gutterBottom>
                      Active Projects
                    </Typography>
                    <Typography variant="h4">
                      {analytics.data.projects.active}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
              <Grid item xs={12} sm={6} md={3}>
                <Card>
                  <CardContent>
                    <Typography color="text.secondary" gutterBottom>
                      Total Tasks
                    </Typography>
                    <Typography variant="h4">
                      {analytics.data.tasks.total}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
              <Grid item xs={12} sm={6} md={3}>
                <Card>
                  <CardContent>
                    <Typography color="text.secondary" gutterBottom>
                      Resolved Tasks
                    </Typography>
                    <Typography variant="h4">
                      {analytics.data.tasks.resolved}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            </Grid>
          ) : (
            <Alert severity="error">Failed to load analytics</Alert>
          )}
        </Box>
      )}

      <Box sx={{ mt: 3 }}>
        <Typography variant="h6" gutterBottom>
          My Tasks
        </Typography>
        {tasksData?.data && tasksData.data.length > 0 ? (
          <Typography variant="body2" color="text.secondary">
            You have {tasksData.data.length} assigned task(s)
          </Typography>
        ) : (
          <Typography variant="body2" color="text.secondary">
            No tasks assigned
          </Typography>
        )}
      </Box>
    </Box>
  );
};

export default Dashboard;

