import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';

// Layouts
import { MainLayout } from '../layouts/MainLayout';
import { DashboardLayout } from '../layouts/DashboardLayout';
import { AuthLayout } from '../layouts/AuthLayout';

// Guard
import { ProtectedRoute } from './ProtectedRoute';

// Public Pages
import { LandingPage } from '../pages/LandingPage';
import { ExplorePage } from '../pages/ExplorePage';
import { CampaignDetailsPage } from '../pages/CampaignDetailsPage';
import { LoginPage } from '../pages/LoginPage';
import { RegisterPage } from '../pages/RegisterPage';
import { ProfilePage } from '../pages/ProfilePage';
import { UnauthorizedPage } from '../pages/UnauthorizedPage';
import { AccessDeniedPage } from '../pages/AccessDeniedPage';
import { NotFoundPage } from '../pages/NotFoundPage';

// Creator Pages
import { CreatorDashboardPage } from '../pages/creator/CreatorDashboardPage';
import { CreateCampaignPage } from '../pages/creator/CreateCampaignPage';
import { ManageCampaignsPage } from '../pages/creator/ManageCampaignsPage';

// Backer Pages
import { BackerDashboardPage } from '../pages/backer/BackerDashboardPage';
import { ContributionHistoryPage } from '../pages/backer/ContributionHistoryPage';

export const AppRoutes = () => {
  return (
    <Routes>
      {/* Auth Layout Routes */}
      <Route element={<AuthLayout />}>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
      </Route>

      {/* Main Public Routes with Header & Footer */}
      <Route element={<MainLayout />}>
        <Route path="/" element={<LandingPage />} />
        <Route path="/explore" element={<ExplorePage />} />
        <Route path="/campaigns/:id" element={<CampaignDetailsPage />} />
        <Route path="/unauthorized" element={<UnauthorizedPage />} />
        <Route path="/access-denied" element={<AccessDeniedPage />} />
        <Route path="/404" element={<NotFoundPage />} />
      </Route>

      {/* Dashboard Routes with Sidebar & Top Header */}
      <Route element={<DashboardLayout />}>
        {/* Profile (any authenticated role) */}
        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <ProfilePage />
            </ProtectedRoute>
          }
        />

        {/* Creator Routes */}
        <Route
          path="/dashboard/creator"
          element={
            <ProtectedRoute requiredRole="CREATOR">
              <CreatorDashboardPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/campaigns/create"
          element={
            <ProtectedRoute requiredRole="CREATOR">
              <CreateCampaignPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/campaigns/manage"
          element={
            <ProtectedRoute requiredRole="CREATOR">
              <ManageCampaignsPage />
            </ProtectedRoute>
          }
        />

        {/* Backer Routes */}
        <Route
          path="/dashboard/backer"
          element={
            <ProtectedRoute requiredRole="BACKER">
              <BackerDashboardPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/contributions/history"
          element={
            <ProtectedRoute requiredRole="BACKER">
              <ContributionHistoryPage />
            </ProtectedRoute>
          }
        />
      </Route>

      {/* Catch-all 404 */}
      <Route path="*" element={<Navigate to="/404" replace />} />
    </Routes>
  );
};
