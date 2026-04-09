import React, { useContext } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import LanguageSelector from './LanguageSelector';
import { useTranslation } from 'react-i18next';
import { getProfilePhotoUrl } from '../utils/imageUtils';
import './Navbar.css';

const Navbar = () => {
  const { user, logout, isAuthenticated } = useContext(AuthContext);
  const location = useLocation();
  const { t } = useTranslation();
  const [hoveredLink, setHoveredLink] = React.useState(null);
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  const profilePhotoUrl = getProfilePhotoUrl(user?.profilePhoto);

  const toggleMenu = () => setIsMenuOpen((prev) => !prev);
  const closeMenu = () => setIsMenuOpen(false);

  const getLinkStyle = (linkName) => ({

    ...styles.link,
    color: hoveredLink === linkName ? '#fff' : '#FFD700',
    textShadow: hoveredLink === linkName ? '0 0 10px rgba(255, 215, 0, 0.8)' : 'none',
    transform: hoveredLink === linkName ? 'translateY(-2px)' : 'translateY(0)'
  });

  return (
    <nav style={styles.nav}>
      <div style={styles.container}>
        <div style={styles.logoContainer}>
          <Link to="/" style={styles.logo}>
            <div style={styles.cloudLiteracyLogo}>
              <div style={styles.cloudIconWrapper}>
                <span style={styles.mainCloudIcon}>☁️</span>
                <span style={styles.sparkle1}>✨</span>
                <span style={styles.sparkle2}>✨</span>
              </div>
              <div style={styles.logoTextWrapper}>
                <span style={styles.cloudText}>Cloud</span>
                <span style={styles.literacyText}>Literacy</span>
              </div>
              <div style={styles.tagline}>Elevate Your DevOps Journey</div>
            </div>
          </Link>
        </div>
        <button
          className={`navbar-toggle ${isMenuOpen ? 'open' : ''}`}
          onClick={toggleMenu}
          aria-label="Toggle navigation menu"
          aria-expanded={isMenuOpen}
          type="button"
        >
          <span className="navbar-toggle-bar" />
          <span className="navbar-toggle-bar" />
          <span className="navbar-toggle-bar" />
        </button>
        <div className={`navbar-menu ${isMenuOpen ? 'open' : ''}`} style={styles.menu}>
          <LanguageSelector />
          <Link 
            to="/" 
            style={getLinkStyle('home')}
            onClick={closeMenu}
            onMouseEnter={() => setHoveredLink('home')}
            onMouseLeave={() => setHoveredLink(null)}
          >
            {t('nav:home')}
          </Link>
          <Link 
            to={location.pathname === '/modules' ? '/' : '/modules'} 
            style={getLinkStyle('modules')}
            onClick={closeMenu}
            onMouseEnter={() => setHoveredLink('modules')}
            onMouseLeave={() => setHoveredLink(null)}
          >
            {t('nav:modules')}
          </Link>
          <Link 
            to={location.pathname === '/chat' ? '/' : '/chat'} 
            style={getLinkStyle('chat')}
            onClick={closeMenu}
            onMouseEnter={() => setHoveredLink('chat')}
            onMouseLeave={() => setHoveredLink(null)}
          >
            {t('nav:chat')}
          </Link>
          <Link 
            to={location.pathname === '/polls' ? '/' : '/polls'}  
            style={getLinkStyle('polls')}
            onClick={closeMenu}
            onMouseEnter={() => setHoveredLink('polls')}
            onMouseLeave={() => setHoveredLink(null)}
          >
            {t('nav:polls')}
          </Link>
          {isAuthenticated && user?.role !== 'admin' && !user?.isSuperAdmin && user?.role !== 'partner' && (
            <Link 
              to={location.pathname === '/vouchers' ? '/' : '/vouchers'} 
              style={getLinkStyle('vouchers')}
              onClick={closeMenu}
              onMouseEnter={() => setHoveredLink('vouchers')}
              onMouseLeave={() => setHoveredLink(null)}
            >
              🎓 {t('nav:vouchers')}
            </Link>
          )}

          <Link 
            to={location.pathname === '/about' ? '/' : '/about'} 
            style={getLinkStyle('about')}
            onClick={closeMenu}
            onMouseEnter={() => setHoveredLink('about')}
            onMouseLeave={() => setHoveredLink(null)}
          >
            {t('nav:about')}
          </Link>

          <Link 
            to={location.pathname === '/contact' ? '/' : '/contact'} 
            style={getLinkStyle('contact')}
            onClick={closeMenu}
            onMouseEnter={() => setHoveredLink('contact')}
            onMouseLeave={() => setHoveredLink(null)}
          >
            {t('nav:contact')}
          </Link>
          {isAuthenticated ? (
            <>
              {user?.role === 'admin' && (
                <Link 
                  to={location.pathname === '/admin' ? '/' : '/admin'} 
                  style={getLinkStyle('admin')}
                  onMouseEnter={() => setHoveredLink('admin')}
                  onMouseLeave={() => setHoveredLink(null)}
                >
                  {t('nav:admin')}
                </Link>
              )}
              <Link
                to={location.pathname === '/profile' ? '/' : '/profile'}
                style={styles.profileLink}
                className="profile-link"
                onClick={closeMenu}
                title={user?.name || 'Profile'}
                aria-label={`Profile menu for ${user?.name || 'user'}`}
              >
                {user?.profilePhoto ? (
                  <img 
                    src={profilePhotoUrl} 
                    alt="Profile" 
                    style={styles.navProfileImage} 
                    className="nav-profile-image"
                  />
                ) : (
                  <div style={styles.navProfilePlaceholder} className="nav-profile-placeholder">
                    {user?.name?.charAt(0).toUpperCase()}
                  </div>
                )}
              </Link>
              <button onClick={() => { logout(); closeMenu(); }} style={styles.logoutButton}>
                {t('auth:logout')}
              </button>
            </>
          ) : (
            <>
              <Link 
                to={location.pathname === '/login' ? '/' : '/login'} 
                style={getLinkStyle('login')}
                onClick={closeMenu}
                onMouseEnter={() => setHoveredLink('login')}
                onMouseLeave={() => setHoveredLink(null)}
              >
                {t('auth:login')}
              </Link>
              <Link 
                to={location.pathname === '/register' ? '/' : '/register'} 
                style={getLinkStyle('register')}
                onClick={closeMenu}
                onMouseEnter={() => setHoveredLink('register')}
                onMouseLeave={() => setHoveredLink(null)}
              >
                {t('auth:register')}
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

const styles = {
  nav: {
    backgroundColor: '#000',
    borderBottom: '2px solid #FFD700',
    padding: '15px 0',
    boxShadow: '0 2px 10px rgba(255, 215, 0, 0.1)'
  },
  container: {
    maxWidth: '1400px',
    margin: '0 auto',
    padding: '0 20px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  logo: {
    color: '#FFD700',
    textDecoration: 'none',
    fontSize: '24px',
    fontWeight: 'bold',
    display: 'flex',
    alignItems: 'center',
    gap: '15px',
    marginBottom: '5px'
  },
  logoContainer: {
    display: 'flex',
    alignItems: 'center',
    flex: '1 1 auto',
    minWidth: 0
  },
  logoIcon: {
    fontSize: '28px'
  },
  cloudLiteracyLogo: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    position: 'relative'
  },
  cloudIconWrapper: {
    position: 'relative',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center'
  },
  mainCloudIcon: {
    fontSize: '42px',
    filter: 'drop-shadow(0 0 10px rgba(255, 215, 0, 0.6))',
    animation: 'pulse 2s ease-in-out infinite'
  },
  sparkle1: {
    position: 'absolute',
    top: '-5px',
    right: '-5px',
    fontSize: '14px',
    animation: 'sparkle 1.5s ease-in-out infinite'
  },
  sparkle2: {
    position: 'absolute',
    bottom: '-5px',
    left: '-5px',
    fontSize: '12px',
    animation: 'sparkle 1.5s ease-in-out infinite 0.75s'
  },
  logoTextWrapper: {
    display: 'flex',
    flexDirection: 'column',
    lineHeight: '1.2'
  },
  cloudText: {
    fontSize: '22px',
    fontWeight: 'bold',
    background: 'linear-gradient(135deg, #FFD700 0%, #FFA500 50%, #FFD700 100%)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    letterSpacing: '1px',
    fontFamily: 'Arial Black, sans-serif',
    textShadow: '0 2px 10px rgba(255, 215, 0, 0.3)'
  },
  literacyText: {
    fontSize: '22px',
    fontWeight: 'bold',
    color: '#fff',
    letterSpacing: '1px',
    fontFamily: 'Arial Black, sans-serif',
    textShadow: '0 2px 8px rgba(255, 255, 255, 0.3)'
  },
  tagline: {
    position: 'absolute',
    bottom: '-18px',
    left: '54px',
    fontSize: '10px',
    color: '#FFD700',
    fontStyle: 'italic',
    letterSpacing: '0.5px',
    opacity: 0.9
  },
  menu: {
    display: 'flex',
    alignItems: 'center',
    gap: '25px'
  },
  link: {
    color: '#FFD700',
    textDecoration: 'none',
    fontSize: '16px',
    fontWeight: '500',
    transition: 'all 0.3s',
    cursor: 'pointer',
    background: 'none',
    border: 'none'
  },
  userName: {
    color: '#ccc',
    fontSize: '15px'
  },
  profileLink: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    textDecoration: 'none',
    cursor: 'pointer'
  },
  logoutButton: {
    backgroundColor: '#FFD700',
    color: '#000',
    border: 'none',
    padding: '8px 20px',
    borderRadius: '6px',
    fontSize: '15px',
    fontWeight: 'bold',
    cursor: 'pointer',
    transition: 'all 0.3s'
  },
  navProfileImage: {
    width: '35px',
    height: '35px',
    borderRadius: '50%',
    objectFit: 'cover',
    border: '2px solid #FFD700',
    marginRight: '8px'
  },
  navProfilePlaceholder: {
    width: '35px',
    height: '35px',
    borderRadius: '50%',
    backgroundColor: '#FFD700',
    color: '#000',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    fontSize: '18px',
    fontWeight: 'bold',
    marginRight: '8px'
  }
};

// Add floating animation for clouds
const styleSheet = document.styleSheets[0];
const keyframes = `
@keyframes float {
  0%, 100% {
    transform: translateY(0px);
  }
  50% {
    transform: translateY(-5px);
  }
}

@keyframes pulse {
  0%, 100% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.05);
  }
}

@keyframes sparkle {
  0%, 100% {
    opacity: 0.3;
    transform: scale(0.8);
  }
  50% {
    opacity: 1;
    transform: scale(1.2);
  }
}`;

if (styleSheet) {
  try {
    styleSheet.insertRule(keyframes, styleSheet.cssRules.length);
  } catch (e) {
    // Animation already exists
  }
}

export default Navbar;
