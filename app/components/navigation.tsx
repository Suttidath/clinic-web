// components/navigation.tsx
import DashboardIcon from '@mui/icons-material/Dashboard';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import BarChartIcon from '@mui/icons-material/BarChart';
import DescriptionIcon from '@mui/icons-material/Description';
import LayersIcon from '@mui/icons-material/Layers';

export const navigationItems = [
  { type: 'header', title: 'Main items' },
  { type: 'item', title: 'Dashboard', icon: <DashboardIcon />, href: '/' },
  { type: 'item', title: 'Orders', icon: <ShoppingCartIcon />, href: '/orders' },
  { type: 'divider' },
  { type: 'header', title: 'Analytics' },
  {
    type: 'item',
    title: 'Reports',
    icon: <BarChartIcon />,
    children: [
      { title: 'Sales', icon: <DescriptionIcon />, href: '/orders' },
      { title: 'Traffic', icon: <DescriptionIcon />, href: '/orders' },
    ],
  },
  { type: 'item', title: 'Integrations', icon: <LayersIcon />, href: '/orders' },
  {
    type: 'item',
    title: 'data',
    icon: <BarChartIcon />,
    children: [
      { title: 'data1', icon: <DescriptionIcon />, href: '/data/data1' },
      { title: 'data2', icon: <DescriptionIcon />, href: '/data/data2' },
    ],
  },
];
