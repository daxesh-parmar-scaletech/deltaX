import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Bot, Users, MessageCircle, FileText, Settings, LogOut } from 'lucide-react';
import { useApp } from '../../contexts/AppContext';

export const Sidebar: React.FC = () => {
  const { currentRole } = useApp();

  const coachMenuItems = [
    { icon: LayoutDashboard, label: 'Dashboard', path: '/dashboard' },
    { icon: Bot, label: 'AI Agents', path: '/agents' },
    { icon: Users, label: 'Clients', path: '/clients' },
    { icon: Settings, label: 'Settings', path: '/settings' },
  ];

  const clientMenuItems = [
    { icon: MessageCircle, label: 'Chat', path: '/chat' },
    { icon: FileText, label: 'Outputs', path: '/outputs' },
  ];

  const menuItems = currentRole === 'coach' ? coachMenuItems : clientMenuItems;

  return (
    <div className="hidden md:flex md:w-64 md:flex-col md:fixed md:inset-y-0 ">
      <div className="flex flex-col flex-grow pt-5 bg-white shadow-sm border-r border-gray-200 overflow-y-auto">
        <div className="flex items-center flex-shrink-0 px-4">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <Bot className="h-5 w-5 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900">CoachAI</h1>
              <p className="text-xs text-gray-500 capitalize">{currentRole} Portal</p>
            </div>
          </div>
        </div>

        <div className="mt-8 flex-grow flex flex-col">
          <nav className="flex-1 px-2 space-y-1">
            {menuItems.map(item => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `group flex items-center px-2 py-2 text-sm font-medium rounded-md transition-colors ${
                    isActive ? 'bg-blue-100 text-blue-900' : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                  }`
                }
              >
                <item.icon className="mr-3 flex-shrink-0 h-5 w-5" />
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex-shrink-0 p-2">
            <button className="group flex items-center w-full px-2 py-2 text-sm font-medium text-gray-600 rounded-md hover:bg-gray-50 hover:text-gray-900 transition-colors">
              <LogOut className="mr-3 flex-shrink-0 h-5 w-5" />
              Sign Out
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
