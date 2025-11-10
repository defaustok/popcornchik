import React, { useState, useEffect } from 'react';
import { Link, useLocation, Outlet } from 'react-router-dom';
import { Home, Clock, Settings, Leaf, Menu, X, HardDrive, Search, Film, Compass } from 'lucide-react';
import { config } from '../config/environment';
import { api } from '../utils/apiClient';
import './Layout.css';

const Layout = () => {
  const location = useLocation();
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [cacheStats, setCacheStats] = useState({
    totalSizeFormatted: '0 B',
    activeTorrents: 0,
    diskUsage: { percentage: 0 }
  });

  const navigationItems = [
    { path: '/', icon: Home, label: 'Home' },
    { path: '/recent', icon: Clock, label: 'Recent' },
    { path: '/search', icon: Search, label: 'Search' },
    { path: '/browse', icon: Compass, label: 'Browse' },
    { path: '/videos', icon: Film, label: 'Videos' },
    { path: '/settings', icon: Settings, label: 'Settings' }
  ];

  useEffect(() => {
    const loadCacheStats = async () => {
      try {
        const [stats, torrentsRes, diskRes] = await Promise.all([
          api.get(config.getApiUrl('/api/cache/stats')).catch(() => ({})),
          api.get(config.api.torrents).catch(() => ([])),
          api.get(config.getApiUrl('/api/system/disk')).catch(() => ({ stdout: '' }))
        ]);

        // Normalize torrents list shape
        const torrents = Array.isArray(torrentsRes) ? torrentsRes : (torrentsRes?.torrents || []);

        // Parse disk stdout (df-like output)
        const parseDiskStdout = (stdout) => {
          try {
            const lines = (stdout || '').trim().split('\n');
            const dataLine = lines.find(l => l && !l.toLowerCase().includes('filesystem')) || '';
            const parts = dataLine.trim().split(/\s+/);
            // Expected: Filesystem 1024-blocks Used Available Capacity ...
            const totalBlocks = parseInt(parts[1], 10) || 0;
            const usedBlocks = parseInt(parts[2], 10) || 0;
            const totalBytes = totalBlocks * 1024;
            const usedBytes = usedBlocks * 1024;
            const percentage = totalBytes > 0 ? (usedBytes / totalBytes) * 100 : 0;
            return { totalBytes, usedBytes, percentage };
          } catch {
            return { totalBytes: 0, usedBytes: 0, percentage: 0 };
          }
        };

        const { totalBytes } = parseDiskStdout(diskRes?.stdout || '');

        // Format bytes helper
        const formatBytes = (bytes) => {
          if (!bytes || bytes <= 0) return '0 B';
          const k = 1024;
          const sizes = ['B', 'KB', 'MB', 'GB', 'TB'];
          const i = Math.floor(Math.log(bytes) / Math.log(k));
          return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
        };

        // Cache stats now provide memoryRSS_MB, limitMB, usagePercent
        const memoryMB = stats?.memoryRSS_MB || 0;
        const totalDisk = totalBytes || 1;
        const cacheUsagePercentage = totalDisk > 0 ? ((memoryMB * 1024 * 1024) / totalDisk) * 100 : 0;

        setCacheStats({
          totalSizeFormatted: `${memoryMB} MB`,
          activeTorrents: torrents.length,
          diskUsage: {
            percentage: stats?.usagePercent || 0,
            total: totalDisk
          },
          cacheUsagePercentage,
          totalDiskFormatted: formatBytes(totalDisk)
        });
      } catch (error) {
        console.error('Error loading cache stats:', error);
      }
    };

    loadCacheStats();
    const interval = setInterval(loadCacheStats, 10000); // Update every 10 seconds
    return () => clearInterval(interval);
  }, []);

  const toggleSidebar = () => {
    setSidebarCollapsed(!sidebarCollapsed);
  };

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  return (
    <div className="layout">
      {/* Mobile Header */}
      <div className="mobile-header">
        <button onClick={toggleMobileMenu} className="mobile-menu-toggle">
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
        <div className="mobile-logo">
          <Leaf size={24} />
          <span>popcornchik Lite</span>
        </div>
      </div>

      {/* Sidebar */}
      <aside className={`sidebar ${sidebarCollapsed ? 'collapsed' : ''} ${mobileMenuOpen ? 'mobile-open' : ''}`}>
        <div className="sidebar-header">
          <div className="logo">
            <Leaf size={sidebarCollapsed ? 28 : 32} />
            {!sidebarCollapsed && <span>popcornchik Lite</span>}
          </div>
          {!sidebarCollapsed && (
            <button onClick={toggleSidebar} className="sidebar-toggle desktop-only">
              <Menu size={20} />
            </button>
          )}
          {sidebarCollapsed && (
            <button onClick={toggleSidebar} className="sidebar-toggle desktop-only collapsed-toggle">
              <Menu size={18} />
            </button>
          )}
        </div>
        
        <nav className="sidebar-nav">
          {navigationItems.map(({ path, icon: IconComponent, label }) => {
            const Icon = IconComponent;
            return (
              <Link
                key={path}
                to={path}
                className={`nav-item ${location.pathname === path ? 'active' : ''}`}
                onClick={() => setMobileMenuOpen(false)}
              >
                <Icon size={20} />
                {!sidebarCollapsed && <span>{label}</span>}
              </Link>
            );
          })}
        </nav>
        
        {!sidebarCollapsed && (
          <div className="cache-stats">
            <Link to="/cache" className="cache-link">
              <div className="cache-header">
                <HardDrive size={16} />
                <span>Cache</span>
              </div>
              <div className="cache-info">
                <div className="cache-stat">
                  <span>Size: {cacheStats.totalSizeFormatted}</span>
                </div>
                <div className="cache-stat">
                  <span>Torrents: {cacheStats.activeTorrents}</span>
                </div>
                <div className="disk-usage-mini">
                  <div className="disk-bar-mini">
                    <div 
                      className="disk-fill-mini"
                      style={{ width: `${cacheStats.cacheUsagePercentage || 0}%` }}
                    />
                  </div>
                  <span>{(cacheStats.cacheUsagePercentage || 0).toFixed(1)}% of {cacheStats.totalDiskFormatted}</span>
                </div>
              </div>
            </Link>
          </div>
        )}
        
        {!sidebarCollapsed && (
          <div className="sidebar-footer">
            <div className="app-info">
              <p>popcornchik Lite v1.0</p>
              <p>Premium Streaming</p>
            </div>
          </div>
        )}
      </aside>

      {/* Main Content */}
      <main className={`main-content ${sidebarCollapsed ? 'expanded' : ''}`}>
        <Outlet />
      </main>

      {/* Mobile Overlay */}
      {mobileMenuOpen && (
        <div 
          className="mobile-overlay" 
          onClick={() => setMobileMenuOpen(false)}
        />
      )}
    </div>
  );
};

export default Layout;
