import React from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { WifiOff } from 'lucide-react';
import { useOnlineStatus } from '../hooks/usePWAInstall';

export const OfflineIndicator: React.FC = () => {
  const isOnline = useOnlineStatus();

  return (
    <AnimatePresence>
      {!isOnline && (
        <motion.div
          initial={{ opacity: 0, y: 12, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 8, scale: 0.97 }}
          transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="fixed bottom-5 left-5 lg:left-64 z-50 px-3.5 py-2 rounded-2xl border-2 border-b-[4px] border-amber-400 border-b-amber-600 bg-amber-50 dark:bg-[#1E1912] text-xs font-extrabold text-amber-900 dark:text-amber-200 shadow-lg flex items-center gap-2"
        >
          <WifiOff className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400 shrink-0" />
          <span>Offline Mode · Practice works with cached chapters</span>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
