import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { TopBar } from './components/TopBar';
import { Sidebar } from './components/Sidebar';
import { StarfieldCanvas } from './components/StarfieldCanvas';
import { AetherLoader } from './components/AetherLoader';
import { RemoteErrorBoundary } from './components/RemoteErrorBoundary';
import { NotFoundPage } from './components/NotFoundPage';
import '@aether/shared/dist/tokens.css';

// Micro-Frontend Dynamic Remote Imports
const RemoteNavApp = lazy(() => import('remote_nav/App'));
const RemoteTelemetryApp = lazy(() => import('remote_telemetry/App'));
const RemoteStarmapApp = lazy(() => import('remote_starmap/App'));
const RemoteCommsApp = lazy(() => import('remote_comms/App'));

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        {/* Page 1: Command Deck (Remote 1) */}
        <Route
          path="/"
          element={
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="w-full h-full"
            >
              <RemoteErrorBoundary moduleName="COMMAND DECK (REMOTE-NAV)">
                <Suspense fallback={<AetherLoader label="INITIALIZING COMMAND DECK..." />}>
                  <RemoteNavApp />
                </Suspense>
              </RemoteErrorBoundary>
            </motion.div>
          }
        />

        {/* Page 2: Telemetry (Remote 2) */}
        <Route
          path="/telemetry"
          element={
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="w-full h-full"
            >
              <RemoteErrorBoundary moduleName="TELEMETRY (REMOTE-TELEMETRY)">
                <Suspense fallback={<AetherLoader label="CONNECTING TELEMETRY FEEDS..." />}>
                  <RemoteTelemetryApp />
                </Suspense>
              </RemoteErrorBoundary>
            </motion.div>
          }
        />

        {/* Page 3: Star Map (Remote 3) */}
        <Route
          path="/starmap"
          element={
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="w-full h-full"
            >
              <RemoteErrorBoundary moduleName="STAR MAP (REMOTE-STARMAP)">
                <Suspense fallback={<AetherLoader label="LOADING 3D STAR MAP SHADERS..." />}>
                  <RemoteStarmapApp />
                </Suspense>
              </RemoteErrorBoundary>
            </motion.div>
          }
        />

        {/* Page 4: Communications & AI (Remote 4) */}
        <Route
          path="/comms"
          element={
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="w-full h-full"
            >
              <RemoteErrorBoundary moduleName="COMMS & AI (REMOTE-COMMS)">
                <Suspense fallback={<AetherLoader label="LINKING NEURAL CORE..." />}>
                  <RemoteCommsApp />
                </Suspense>
              </RemoteErrorBoundary>
            </motion.div>
          }
        />

        {/* Page 5: 404 System Diagnostics */}
        <Route
          path="*"
          element={
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="w-full h-full"
            >
              <NotFoundPage />
            </motion.div>
          }
        />
      </Routes>
    </AnimatePresence>
  );
}

export function App() {
  return (
    <BrowserRouter>
      <div className="relative min-h-screen bg-[#05070A] text-[#E6EDF3] font-body overflow-x-hidden">
        {/* Dynamic Shader Starfield Background */}
        <StarfieldCanvas />

        {/* Top Header Bar */}
        <TopBar />

        {/* Side Navigation */}
        <Sidebar />

        {/* Main Content Area */}
        <main className="pt-[60px] sm:pl-[80px] min-h-[calc(100vh-60px)] relative z-10">
          <AnimatedRoutes />
        </main>
      </div>
    </BrowserRouter>
  );
}
