import { useState, useEffect } from 'react';
import { WifiOff, Wifi, RefreshCw } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from './ui/button';

export function OfflineIndicator() {
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [showReconnected, setShowReconnected] = useState(false);

  useEffect(() => {
    const handleOnline = () => {
      setIsOnline(true);
      setShowReconnected(true);
      
      // Hide reconnected message after 3 seconds
      setTimeout(() => {
        setShowReconnected(false);
      }, 3000);
    };

    const handleOffline = () => {
      setIsOnline(false);
      setShowReconnected(false);
    };

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const handleReload = () => {
    window.location.reload();
  };

  return (
    <AnimatePresence>
      {(!isOnline || showReconnected) && (
        <motion.div
          initial={{ y: -100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -100, opacity: 0 }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
          className={`fixed top-0 left-0 right-0 z-50 ${
            isOnline 
              ? 'bg-green-600' 
              : 'bg-orange-600'
          }`}
        >
          <div className="container mx-auto px-4 py-3">
            <div className="flex items-center justify-between text-white">
              <div className="flex items-center gap-3">
                {isOnline ? (
                  <>
                    <Wifi className="w-5 h-5" />
                    <div>
                      <p className="font-medium">You're back online!</p>
                      <p className="text-sm text-white/90">Syncing your data...</p>
                    </div>
                  </>
                ) : (
                  <>
                    <WifiOff className="w-5 h-5" />
                    <div>
                      <p className="font-medium">You're offline</p>
                      <p className="text-sm text-white/90">Recent data is cached and available</p>
                    </div>
                  </>
                )}
              </div>

              {!isOnline && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleReload}
                  className="text-white hover:bg-white/20 gap-2"
                >
                  <RefreshCw className="w-4 h-4" />
                  <span className="hidden sm:inline">Retry</span>
                </Button>
              )}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
