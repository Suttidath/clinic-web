'use client';
import "./globals.css";
import { useState } from 'react';
import {
  CssBaseline,
  IconButton,
  AppBar,
  Box,
  Drawer,
  Toolbar,
  Divider,
} from '@mui/material';
import { MenuOpen , Menu } from '@mui/icons-material'

import Sidebar from './components/SideBar';
import Image from 'next/image';
import ThemeToggle from './components/ThemeToggle';
import { ThemeProvider } from '@/lib/ThemeContext';
import { Noto_Sans_Thai } from 'next/font/google';

const DRAWER_WIDTH = 240;
const COLLAPSED_WIDTH = 72;

const notoSansThai = Noto_Sans_Thai({
  weight: ['100', '300', '400', '500', '700', '900'],
  subsets: ['thai'],
  display: 'swap',
  variable: '--font-noto-sans-thai',
});

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const [collapsed, setCollapsed] = useState(false);
  const drawerWidth = collapsed ? COLLAPSED_WIDTH : DRAWER_WIDTH;

  return (
    <html lang="en" className={notoSansThai.className}>
      <body>
        <ThemeProvider>
          <CssBaseline />
          <Box sx={{ display: 'flex' }}>
            <AppBar position="fixed" elevation={0} color="inherit" sx={{ zIndex: 1201 }}>
              <Toolbar>
                <IconButton
                  size="large"
                  edge="start"
                  onClick={() => setCollapsed((prev) => !prev)}
                  aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
                  sx={{ mr: 1 }}
                >
                  {collapsed ? <Menu /> : <MenuOpen />}
                </IconButton>
                <Box sx={{ flexGrow: 1 }}>
                  <Image
                    src="/images/logo.png"
                    width={180}
                    height={50}
                    alt="logo clinic"
                  />
                </Box>
                <ThemeToggle/>
              </Toolbar>
              <Divider/>
            </AppBar>

            <Drawer
              variant="permanent"
              sx={{
                width: drawerWidth,
                flexShrink: 0,
                whiteSpace: 'nowrap',
                transition: 'width 225ms',
                [`& .MuiDrawer-paper`]: {
                  width: drawerWidth,
                  boxSizing: 'border-box',
                  overflowX: 'hidden',
                  transition: 'width 225ms',
                },
              }}
            >
              <Toolbar />
              <Sidebar collapsed={collapsed} />
            </Drawer>

            <Box
              component="main"
              sx={{ flexGrow: 1 }}
            >
              <Toolbar />
              <Box sx={{ m: 2 }}>{children}</Box>
            </Box>
          </Box>
        </ThemeProvider>
      </body>
    </html>
  );
}

