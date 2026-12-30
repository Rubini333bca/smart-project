import React from 'react';
import { Link, useLocation } from 'react-router-dom';

export default function Sidebar() {
  const location = useLocation();
  const storedUser = JSON.parse(localStorage.getItem('user') || '{}');
  const role = storedUser.role || 'Admin';

  const menuItems = [
    { path: '/admin', label: 'Dashboard', icon: '📊', roles: ['Super Admin', 'Admin', 'Staff', 'Student'] },
    { path: '/assets', label: 'Asset Control', icon: '💻', roles: ['Super Admin', 'Admin', 'Staff', 'Student'] },
    { path: '/allocation', label: 'Allocations', icon: '🔄', roles: ['Super Admin', 'Admin', 'Staff'] },
    { path: '/maintenance', label: 'Maintenance', icon: '🛠️', roles: ['Super Admin', 'Admin', 'Staff'] },
    { path: '/qr-tracking', label: 'QR Tracking', icon: '📱', roles: ['Super Admin', 'Admin', 'Staff', 'Student'] },
    { path: '/reservations', label: 'Reservations', icon: '📅', roles: ['Super Admin', 'Admin', 'Staff', 'Student'] },
    { path: '/returns-overdue', label: 'Returns & Overdue', icon: '⏰', roles: ['Super Admin', 'Admin', 'Staff', 'Student'] },
    { path: '/warranty-lifecycle', label: 'Warranty & Lifecycle', icon: '🛡️', roles: ['Super Admin', 'Admin', 'Staff'] },
    { path: '/lost-damaged', label: 'Lost & Damaged', icon: '⚠️', roles: ['Super Admin', 'Admin', 'Staff', 'Student'] },
    { path: '/smart-analytics', label: 'Smart Analytics', icon: '📈', roles: ['Super Admin', 'Admin'] },
    { path: '/approvals', label: 'Approval Workflow', icon: '✅', roles: ['Super Admin', 'Admin', 'Staff', 'Student'] },
    { path: '/reports', label: 'Reports', icon: '📄', roles: ['Super Admin', 'Admin'] },
    { path: '/users', label: 'User Management', icon: '👥', roles: ['Super Admin', 'Admin'] },
    { path: '/audit-logs', label: 'Audit Logs', icon: '📝', roles: ['Super Admin', 'Admin'] }
  ];

  const visibleItems = menuItems.filter((item) => item.roles.includes(role));

  return (
    <div
      className="d-flex flex-column text-white p-3"
      style={{
        minWidth: '240px',
        background: '#1e1e2f',
        minHeight: '100vh'
      }}
    >
      <div className="mb-3 pb-2 border-bottom border-secondary">
        <h5 className="fw-bold mb-0">SmartAMS</h5>
        <small className="text-info">{role}</small>
      </div>

      <ul className="nav nav-pills flex-column gap-1 flex-grow-1">
        {visibleItems.map((item) => {
          const active = location.pathname === item.path;
          return (
            <li className="nav-item" key={item.path}>
              <Link
                to={item.path}
                className={`nav-link text-white d-flex align-items-center gap-2 py-2 px-3 rounded ${
                  active ? 'bg-primary fw-semibold' : 'opacity-75'
                }`}
              >
                <span>{item.icon}</span>
                <span>{item.label}</span>
              </Link>
            </li>
          );
        })}
      </ul>

      <button
        onClick={() => {
          localStorage.removeItem('user');
          localStorage.removeItem('token');
          window.location.href = '/';
        }}
        className="btn btn-danger w-100 mt-3"
      >
        Logout
      </button>
    </div>
  );
}
