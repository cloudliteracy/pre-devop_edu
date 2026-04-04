// PWA Service - Service Worker Registration and Management

class PWAService {
  constructor() {
    this.registration = null;
    this.isOnline = navigator.onLine;
    this.setupConnectionListeners();
  }

  // Register service worker
  async register() {
    if ('serviceWorker' in navigator) {
      try {
        this.registration = await navigator.serviceWorker.register('/service-worker.js', {
          scope: '/'
        });

        console.log('[PWA] Service Worker registered:', this.registration.scope);

        // Check for updates
        this.registration.addEventListener('updatefound', () => {
          const newWorker = this.registration.installing;
          console.log('[PWA] New Service Worker found');

          newWorker.addEventListener('statechange', () => {
            if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
              // New version available
              this.showUpdateNotification();
            }
          });
        });

        return this.registration;
      } catch (error) {
        console.error('[PWA] Service Worker registration failed:', error);
        throw error;
      }
    } else {
      console.warn('[PWA] Service Workers not supported');
      return null;
    }
  }

  // Unregister service worker
  async unregister() {
    if (this.registration) {
      const success = await this.registration.unregister();
      console.log('[PWA] Service Worker unregistered:', success);
      return success;
    }
    return false;
  }

  // Update service worker
  async update() {
    if (this.registration) {
      await this.registration.update();
      console.log('[PWA] Service Worker update checked');
    }
  }

  // Skip waiting and activate new service worker
  skipWaiting() {
    if (this.registration && this.registration.waiting) {
      this.registration.waiting.postMessage({ type: 'SKIP_WAITING' });
    }
  }

  // Show update notification
  showUpdateNotification() {
    const updateBanner = document.createElement('div');
    updateBanner.style.cssText = `
      position: fixed;
      bottom: 20px;
      left: 50%;
      transform: translateX(-50%);
      background: linear-gradient(135deg, #FFD700 0%, #FFA500 100%);
      color: #000;
      padding: 15px 30px;
      border-radius: 10px;
      box-shadow: 0 5px 20px rgba(255, 215, 0, 0.5);
      z-index: 10000;
      display: flex;
      align-items: center;
      gap: 15px;
      font-weight: bold;
      animation: slideUp 0.3s ease-out;
    `;

    updateBanner.innerHTML = `
      <span>🎉 New version available!</span>
      <button id="pwa-update-btn" style="
        background: #000;
        color: #FFD700;
        border: none;
        padding: 8px 20px;
        border-radius: 5px;
        cursor: pointer;
        font-weight: bold;
      ">Update Now</button>
      <button id="pwa-dismiss-btn" style="
        background: transparent;
        color: #000;
        border: 1px solid #000;
        padding: 8px 20px;
        border-radius: 5px;
        cursor: pointer;
        font-weight: bold;
      ">Later</button>
    `;

    document.body.appendChild(updateBanner);

    document.getElementById('pwa-update-btn').addEventListener('click', () => {
      this.skipWaiting();
      window.location.reload();
    });

    document.getElementById('pwa-dismiss-btn').addEventListener('click', () => {
      updateBanner.remove();
    });
  }

  // Setup connection listeners
  setupConnectionListeners() {
    window.addEventListener('online', () => {
      this.isOnline = true;
      console.log('[PWA] Connection restored');
      this.showConnectionStatus('online');
      this.syncOfflineData();
    });

    window.addEventListener('offline', () => {
      this.isOnline = false;
      console.log('[PWA] Connection lost');
      this.showConnectionStatus('offline');
    });
  }

  // Show connection status
  showConnectionStatus(status) {
    const statusBanner = document.createElement('div');
    statusBanner.style.cssText = `
      position: fixed;
      top: 70px;
      right: 20px;
      background: ${status === 'online' ? '#4CAF50' : '#ff4444'};
      color: white;
      padding: 12px 20px;
      border-radius: 8px;
      box-shadow: 0 3px 10px rgba(0,0,0,0.3);
      z-index: 10000;
      font-weight: bold;
      animation: slideIn 0.3s ease-out;
    `;

    statusBanner.textContent = status === 'online' 
      ? '✓ Back Online' 
      : '⚠ You\'re Offline';

    document.body.appendChild(statusBanner);

    setTimeout(() => {
      statusBanner.style.animation = 'slideOut 0.3s ease-out';
      setTimeout(() => statusBanner.remove(), 300);
    }, 3000);
  }

  // Sync offline data
  async syncOfflineData() {
    if ('serviceWorker' in navigator && 'sync' in this.registration) {
      try {
        await this.registration.sync.register('sync-progress');
        console.log('[PWA] Background sync registered');
      } catch (error) {
        console.error('[PWA] Background sync failed:', error);
      }
    }
  }

  // Request push notification permission
  async requestNotificationPermission() {
    if ('Notification' in window) {
      const permission = await Notification.requestPermission();
      console.log('[PWA] Notification permission:', permission);
      return permission === 'granted';
    }
    return false;
  }

  // Subscribe to push notifications
  async subscribeToPush() {
    if (!this.registration) {
      console.error('[PWA] Service Worker not registered');
      return null;
    }

    try {
      const subscription = await this.registration.pushManager.subscribe({
        userVisibleOnly: true,
        applicationServerKey: this.urlBase64ToUint8Array(
          process.env.REACT_APP_VAPID_PUBLIC_KEY || ''
        )
      });

      console.log('[PWA] Push subscription:', subscription);
      return subscription;
    } catch (error) {
      console.error('[PWA] Push subscription failed:', error);
      return null;
    }
  }

  // Convert VAPID key
  urlBase64ToUint8Array(base64String) {
    const padding = '='.repeat((4 - base64String.length % 4) % 4);
    const base64 = (base64String + padding)
      .replace(/-/g, '+')
      .replace(/_/g, '/');

    const rawData = window.atob(base64);
    const outputArray = new Uint8Array(rawData.length);

    for (let i = 0; i < rawData.length; ++i) {
      outputArray[i] = rawData.charCodeAt(i);
    }
    return outputArray;
  }

  // Cache specific URLs
  async cacheUrls(urls) {
    if (this.registration && this.registration.active) {
      this.registration.active.postMessage({
        type: 'CACHE_URLS',
        urls
      });
    }
  }

  // Check if app is installed
  isInstalled() {
    return window.matchMedia('(display-mode: standalone)').matches ||
           window.navigator.standalone === true;
  }

  // Prompt install
  async promptInstall(deferredPrompt) {
    if (!deferredPrompt) {
      console.warn('[PWA] Install prompt not available');
      return false;
    }

    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    console.log('[PWA] Install prompt outcome:', outcome);
    return outcome === 'accepted';
  }
}

// Add CSS animations
const style = document.createElement('style');
style.textContent = `
  @keyframes slideUp {
    from {
      transform: translate(-50%, 100px);
      opacity: 0;
    }
    to {
      transform: translate(-50%, 0);
      opacity: 1;
    }
  }

  @keyframes slideIn {
    from {
      transform: translateX(400px);
      opacity: 0;
    }
    to {
      transform: translateX(0);
      opacity: 1;
    }
  }

  @keyframes slideOut {
    from {
      transform: translateX(0);
      opacity: 1;
    }
    to {
      transform: translateX(400px);
      opacity: 0;
    }
  }
`;
document.head.appendChild(style);

export default new PWAService();
