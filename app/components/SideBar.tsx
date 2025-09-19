'use client';

import {
  List,
  ListItemIcon,
  ListItemText,
  Typography,
  Divider,
  Collapse,
  Tooltip,
  ListItemButton,
} from '@mui/material';
import Link from 'next/link';
import { useState } from 'react';
import ExpandLess from '@mui/icons-material/ExpandLess';
import ExpandMore from '@mui/icons-material/ExpandMore';
import { navigationItems } from './navigation';
import { usePathname } from 'next/navigation';

export default function Sidebar({ collapsed = false }: { collapsed?: boolean }) {
  const pathname = usePathname()
  const [open, setOpen] = useState<{ [key: string]: boolean }>({});

  const handleToggle = (title: string) => {
    setOpen((prev) => ({ ...prev, [title]: !prev[title] }));
  };

  return (
    <List component="nav" >
      {navigationItems.map((item, idx) => {
        if (item.type === 'header') {
          return (
            <Typography key={idx} variant="subtitle2" 
              sx={{ 
                px: 2, 
                mt: 2, 
                color: 'gray',
                display: collapsed ? 'none' : 'block',
              }}
            >
              {item.title}
            </Typography>
          );
        }

        if (item.type === 'divider') return <Divider key={idx} />;

        // เมนูมี children (submenu)
          if (item.children) {
            return (
              <div key={idx}>
                <Tooltip
                  title={item.title}
                  placement="right"
                  disableHoverListener={!collapsed}
                >
                  <ListItemButton
                    selected={pathname === item.href}
                    onClick={() => handleToggle(item.title)}
                    sx={{
                      cursor: 'pointer',
                      px: collapsed ? 1 : 2,
                      borderRadius: 2 , 
                      my: 0.5, 
                      mx: 1
                    }}
                  >
                    {item.icon && (
                      <ListItemIcon
                        sx={{
                          minWidth: 0,
                          justifyContent: 'center',
                        }}
                      >
                        {item.icon}
                      </ListItemIcon>
                    )}
                    <ListItemText
                      primary={item.title}
                      sx={{ ml: 2, display: collapsed ? 'none' : 'block' }}
                    />
                    {!collapsed && (open[item.title] ? <ExpandLess /> : <ExpandMore />)}
                  </ListItemButton>
                </Tooltip>

                <Collapse in={open[item.title]} timeout="auto" unmountOnExit>
                  <List component="nav" disablePadding>
                    {item.children.map((subItem, subIdx) => (
                      <Tooltip
                        key={subIdx}
                        title={subItem.title}
                        placement="right"
                        disableHoverListener={!collapsed}
                      >
                        <Link href={subItem.href} passHref>
                          <ListItemButton
                            selected={pathname === subItem.href}
                            sx={{ pl: collapsed ? 1 : 4, borderRadius: 2 , my: 0.5, mx: 1 }}
                          >
                            {subItem.icon && (
                              <ListItemIcon
                                sx={{
                                  minWidth: 0,
                                  justifyContent: 'center',
                                  color: pathname === subItem.href ? 'primary.main' : ''
                                }}
                              >
                                {subItem.icon}
                              </ListItemIcon>
                            )}
                            <ListItemText
                              primary={subItem.title}
                              sx={{ ml: 2, display: collapsed ? 'none' : 'block', color: pathname === subItem.href ? 'primary.main' : '' }}
                            />
                          </ListItemButton>
                        </Link>
                      </Tooltip>
                    ))}
                  </List>
                </Collapse>
              </div>
            );
          }

          // เมนูปกติ (ไม่มี children)
          return (
            <Tooltip
              key={idx}
              title={item.title}
              placement="right"
              disableHoverListener={!collapsed}
            >
              <Link href={item.href ?? "#"} passHref>
                <ListItemButton 
                  selected={pathname === item.href} 
                  sx={{ px: collapsed ? 1 : 2, 
                        borderRadius: 2 , 
                        my: 0.5, 
                        mx: 1,
                        '&.Mui-selected:hover': {
                          bgcolor: 'action.hover',
                        },
                        '&:hover': {
                          bgcolor: 'action.hover',
                        },
                   }}
                >
                  {item.icon && (
                    <ListItemIcon
                      sx={{
                        minWidth: 0,
                        justifyContent: 'center',
                        color: pathname === item.href ? 'primary.main' : ''
                      }}
                    >
                      {item.icon}
                    </ListItemIcon>
                  )}
                  <ListItemText
                    primary={item.title}
                    sx={{ ml: 2, display: collapsed ? 'none' : 'block', color: pathname === item.href ? 'primary.main' : '' }}
                  />
                </ListItemButton>
              </Link>
            </Tooltip>
          );
        })}
      </List>
  );
}
