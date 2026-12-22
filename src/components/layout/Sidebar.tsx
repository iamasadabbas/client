import { Drawer, List, ListItem, ListItemButton, ListItemIcon, ListItemText } from '@mui/material';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuthStore } from '../../store/authStore';
import { ROUTES, USER_ROLES } from '../../constants';
import { UserRole } from '../../types';
import DashboardIcon from '@mui/icons-material/Dashboard';
import FolderIcon from '@mui/icons-material/Folder';
import AssignmentIcon from '@mui/icons-material/Assignment';
import TicketIcon from '@mui/icons-material/ConfirmationNumber';
import PeopleIcon from '@mui/icons-material/People';
import AnalyticsIcon from '@mui/icons-material/Analytics';
import PersonIcon from '@mui/icons-material/Person';

const drawerWidth = 240;

const Sidebar: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useAuthStore();

  const menuItems: { text: string; icon: JSX.Element; path: string; roles: UserRole[] }[] = [
    { text: 'Dashboard', icon: <DashboardIcon />, path: ROUTES.DASHBOARD, roles: [USER_ROLES.ADMIN, USER_ROLES.MODERATOR, USER_ROLES.USER] },
    { text: 'Projects', icon: <FolderIcon />, path: ROUTES.PROJECTS, roles: [USER_ROLES.ADMIN, USER_ROLES.MODERATOR, USER_ROLES.USER] },
    { text: 'Tasks', icon: <AssignmentIcon />, path: ROUTES.TASKS, roles: [USER_ROLES.ADMIN, USER_ROLES.MODERATOR, USER_ROLES.USER] },
    { text: 'Tickets', icon: <TicketIcon />, path: ROUTES.TICKETS, roles: [USER_ROLES.ADMIN, USER_ROLES.MODERATOR, USER_ROLES.USER] },
    { text: 'Users', icon: <PeopleIcon />, path: ROUTES.USERS, roles: [USER_ROLES.ADMIN] },
    { text: 'Analytics', icon: <AnalyticsIcon />, path: ROUTES.ANALYTICS, roles: [USER_ROLES.ADMIN, USER_ROLES.MODERATOR] },
    { text: 'Profile', icon: <PersonIcon />, path: ROUTES.PROFILE, roles: [USER_ROLES.ADMIN, USER_ROLES.MODERATOR, USER_ROLES.USER] },
  ];

  const filteredMenuItems = menuItems.filter((item) => user && item.roles.includes(user.role));

  return (
    <Drawer
      variant="permanent"
      sx={{
        width: drawerWidth,
        flexShrink: 0,
        '& .MuiDrawer-paper': {
          width: drawerWidth,
          boxSizing: 'border-box',
          marginTop: '64px',
        },
      }}
    >
      <List>
        {filteredMenuItems.map((item) => (
          <ListItem key={item.text} disablePadding>
            <ListItemButton
              selected={location.pathname === item.path}
              onClick={() => navigate(item.path)}
            >
              <ListItemIcon>{item.icon}</ListItemIcon>
              <ListItemText primary={item.text} />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
    </Drawer>
  );
};

export default Sidebar;

