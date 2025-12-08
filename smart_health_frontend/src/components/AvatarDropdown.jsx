import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

/**
 * AvatarDropdown Component
 * 
 * A reusable dropdown component that displays a user avatar and provides
 * quick access to Profile, Settings, and Logout actions.
 * 
 * Features:
 * - Automatically tracks logged-in user from AuthContext
 * - Shows user's name or first letter as fallback
 * - Click outside to close
 * - Keyboard accessible (Escape, Arrow keys, Enter/Space)
 * - Responsive design
 * - Clean integration with React Router
 * 
 * @example
 * <AvatarDropdown />
 */
export default function AvatarDropdown() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);
  const buttonRef = useRef(null);
  const [focusedIndex, setFocusedIndex] = useState(-1);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target) &&
        buttonRef.current &&
        !buttonRef.current.contains(event.target)
      ) {
        setIsOpen(false);
        setFocusedIndex(-1);
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      document.addEventListener('touchstart', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('touchstart', handleClickOutside);
    };
  }, [isOpen]);

  // Handle keyboard navigation
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (!isOpen) return;

      const menuItems = ['profile', 'settings', 'logout'];
      
      switch (event.key) {
        case 'Escape':
          setIsOpen(false);
          setFocusedIndex(-1);
          buttonRef.current?.focus();
          break;
        case 'ArrowDown':
          event.preventDefault();
          setFocusedIndex((prev) => 
            prev < menuItems.length - 1 ? prev + 1 : 0
          );
          break;
        case 'ArrowUp':
          event.preventDefault();
          setFocusedIndex((prev) => 
            prev > 0 ? prev - 1 : menuItems.length - 1
          );
          break;
        case 'Enter':
        case ' ':
          if (focusedIndex >= 0) {
            event.preventDefault();
            handleMenuItemClick(menuItems[focusedIndex]);
          }
          break;
        default:
          break;
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleKeyDown);
    }

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen, focusedIndex]);

  // Get user's display name or initial
  const getUserDisplay = () => {
    if (!user) return '?';
    
    if (user.name) {
      // Return first letter of name, uppercase
      return user.name.charAt(0).toUpperCase();
    }
    
    if (user.email) {
      // Fallback to first letter of email
      return user.email.charAt(0).toUpperCase();
    }
    
    return '?';
  };

  // Get user's full name for display
  const getUserName = () => {
    if (!user) return 'Guest';
    return user.name || user.email || 'User';
  };

  const toggleDropdown = () => {
    setIsOpen(!isOpen);
    if (!isOpen) {
      setFocusedIndex(-1);
    }
  };

  /**
   * Handle Profile navigation
   * TODO: Connect to your profile route/page
   * Example: navigate('/profile') or navigate(`/user/${user.id}`)
   */
  const handleProfile = () => {
    // Placeholder: Navigate to profile page
    // You can customize this based on your routing structure
    if (user) {
      // Option 1: Navigate to a profile page
      navigate('/patient/dashboard');
      
      // Option 2: Navigate to role-based dashboard
      // const roleRoutes = {
      //   patient: '/patient/dashboard',
      //   doctor: '/doctor/dashboard',
      //   admin: '/admin/dashboard',
      // };
      // navigate(roleRoutes[user.role] || '/dashboard');
      
      // Option 3: Navigate to user-specific profile
      // navigate(`/users/${user.id}/profile`);
    }
  };

  /**
   * Handle Settings navigation
   * TODO: Connect to your settings route/page
   * Example: navigate('/settings') or navigate('/account/settings')
   */
  const handleSettings = () => {
    // Placeholder: Navigate to settings page
    navigate('/settings');
    
    // Alternative: Navigate to account settings
    // navigate('/account/settings');
  };

  /**
   * Handle Logout
   * TODO: Connect to your backend logout endpoint if needed
   * 
   * Current implementation:
   * - Calls logout from AuthContext (clears user state)
   * - Removes token from localStorage
   * - Navigates to login page
   * 
   * If you need to call a backend API:
   * 
   * const handleLogout = async () => {
   *   try {
   *     const token = localStorage.getItem('token');
   *     if (token) {
   *       await fetch('http://localhost:8000/api/logout', {
   *         method: 'POST',
   *         headers: {
   *           'Authorization': `Bearer ${token}`,
   *           'Accept': 'application/json',
   *         },
   *       });
   *     }
   *   } catch (error) {
   *     console.error('Logout API error:', error);
   *   } finally {
   *     logout();
   *     localStorage.removeItem('token');
   *     navigate('/login');
   *   }
   * };
   */
  const handleLogout = () => {
    // Call logout from AuthContext
    logout();
    
    // Remove token from localStorage
    localStorage.removeItem('token');
    
    // Navigate to login page
    navigate('/login');
    
    // TODO: If you need to call backend logout API, uncomment and modify:
    // const token = localStorage.getItem('token');
    // if (token) {
    //   fetch('http://localhost:8000/api/logout', {
    //     method: 'POST',
    //     headers: {
    //       'Authorization': `Bearer ${token}`,
    //       'Accept': 'application/json',
    //     },
    //   }).catch(err => console.error('Logout API error:', err));
    // }
  };

  const handleMenuItemClick = (action) => {
    setIsOpen(false);
    setFocusedIndex(-1);

    switch (action) {
      case 'profile':
        handleProfile();
        break;
      case 'settings':
        handleSettings();
        break;
      case 'logout':
        handleLogout();
        break;
      default:
        break;
    }
  };

  // Don't render if user is not logged in
  if (!user) {
    return null;
  }

  const menuItems = [
    { id: 'profile', label: 'Profile', icon: '👤' },
    { id: 'settings', label: 'Settings', icon: '⚙️' },
    { id: 'logout', label: 'Logout', icon: '🚪' },
  ];

  return (
    <div className="relative">
      {/* Avatar Button */}
      <button
        ref={buttonRef}
        onClick={toggleDropdown}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            toggleDropdown();
          }
        }}
        aria-label="User menu"
        aria-expanded={isOpen}
        aria-haspopup="true"
        className={`
          relative flex items-center justify-center
          w-10 h-10 rounded-full
          bg-gradient-to-br from-indigo-500 to-blue-500
          text-white font-semibold text-lg
          shadow-md hover:shadow-lg
          transition-all duration-200
          focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2
          ${isOpen ? 'ring-2 ring-indigo-500 ring-offset-2' : ''}
        `}
      >
        <span className="select-none">{getUserDisplay()}</span>
        
        {/* Active indicator */}
        {isOpen && (
          <span className="absolute -bottom-1 -right-1 w-3 h-3 bg-green-400 border-2 border-white rounded-full"></span>
        )}
      </button>

      {/* Dropdown Menu */}
      {isOpen && (
        <div
          ref={dropdownRef}
          className="
            absolute right-0 mt-2 w-56
            bg-white rounded-lg shadow-xl
            border border-gray-200
            py-2 z-50
            animate-in fade-in slide-in-from-top-2
          "
          role="menu"
          aria-orientation="vertical"
        >
          {/* User Info Header */}
          <div className="px-4 py-3 border-b border-gray-100">
            <p className="text-sm font-semibold text-gray-900 truncate">
              {getUserName()}
            </p>
            {user.email && (
              <p className="text-xs text-gray-500 truncate mt-1">
                {user.email}
              </p>
            )}
          </div>

          {/* Menu Items */}
          <div className="py-1">
            {menuItems.map((item, index) => (
              <button
                key={item.id}
                onClick={() => handleMenuItemClick(item.id)}
                onMouseEnter={() => setFocusedIndex(index)}
                className={`
                  w-full text-left px-4 py-2.5
                  text-sm text-gray-700
                  flex items-center gap-3
                  transition-colors duration-150
                  ${
                    focusedIndex === index || 
                    (focusedIndex === -1 && index === 0)
                      ? 'bg-indigo-50 text-indigo-700'
                      : 'hover:bg-gray-50 hover:text-gray-900'
                  }
                  ${item.id === 'logout' ? 'border-t border-gray-100 mt-1 pt-3 text-red-600 hover:bg-red-50 hover:text-red-700' : ''}
                  focus:outline-none focus:bg-indigo-50 focus:text-indigo-700
                `}
                role="menuitem"
                tabIndex={focusedIndex === index ? 0 : -1}
              >
                <span className="text-base" aria-hidden="true">
                  {item.icon}
                </span>
                <span>{item.label}</span>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

