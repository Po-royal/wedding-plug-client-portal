// src/routes.js
// import React from 'react';
import { Routes, Route } from 'react-router-dom';

import ClientLayout from './layouts/ClientLayout';

import Home from './pages/client/Home/Home';
import ClientDashboard from './pages/client/ClientDashboard';
import AllSet from './pages/client/AllSet/AllSet';
import ChatOffer from './pages/client/ChatOffer/ChatOffer';
import Chats from './pages/client/Chats/Chats';

import EventSetup from './pages/client/EventSetup/EventSetup';
import KnowYou from './pages/client/KnowYou/KnowYou';
import Login from './pages/client/Login/Login';
import NotificationEmpty from './pages/client/NotificationEmpty/NotificationEmpty';
import Notifications from './pages/client/Notifications/Notifications';
import Otp from './pages/client/Otp/Otp';
import PlannerCreate from './pages/client/PlannerCreate/PlannerCreate';
import PlannerEmpty from './pages/client/PlannerEmpty/PlannerEmpty';
import PlannerList from './pages/client/PlannerList/PlannerList';
import PlannerTaskModal from './pages/client/PlannerTaskModal/PlannerTaskModal';
import PlannerTasks from './pages/client/PlannerTasks/PlannerTasks';
import Role from './pages/client/Role/Role';
import SignUp from './pages/client/SignUp/SignUp';
import Success from './pages/client/Success/Success';
import VendorCat from './pages/client/VendorCategory/VendorCat';
import VendorDis from './pages/client/VendorDiscovery/VendorDis';
import VendorList from './pages/client/VendorList/VendorList';
import VendorProfile from './pages/client/VendorProfile/VendorProfile';
import VendorProfileFaqs from './pages/client/VendorProfile/VendorProfileFaqs';
import VendorProfilePortfolio from './pages/client/VendorProfile/VendorProfilePortfolio';
import VendorProfileReviews from './pages/client/VendorProfile/VendorProfileReviews';
import WelcomePage from './pages/client/WelcomePage/WelcomePage';

import type { AuthContextType } from './context/authTypes';

const AppRoutes: React.FC<{ authState: Pick<AuthContextType, 'isAuthenticated' | 'user' | 'token' | 'loading'> & { user: AuthContextType['user'] } }> = () => {
  return (
<Routes>
      {/* Public Routes */}
      <Route path="/" element={<Home />} />
      <Route path="/welcome" element={<WelcomePage />} />
      <Route path="/signup" element={<SignUp />} />
      <Route path="/otp" element={<Otp />} />
      <Route path="/success" element={<Success />} />
      <Route path="/login" element={<Login />} />
      <Route path="/know-you" element={<KnowYou />} />
      <Route path="/role" element={<Role />} />
      <Route path="/event-setup" element={<EventSetup />} />
      <Route path="/all-set" element={<AllSet />} />

      <Route path="/vendors" element={<VendorCat />} />
      <Route path="/vendors/list" element={<VendorList />} />
      <Route path="/vendors/discover" element={<VendorDis />} />
      <Route path="/vendors/profile" element={<VendorProfile />} />
      <Route path="/vendors/profile/portfolio" element={<VendorProfilePortfolio />} />
      <Route path="/vendors/profile/reviews" element={<VendorProfileReviews />} />
      <Route path="/vendors/profile/faqs" element={<VendorProfileFaqs />} />

      <Route path="/chats" element={<Chats />} />
      <Route path="/chats/thread" element={<div>Chat thread page not implemented</div>} />

      <Route path="/chats/offer" element={<ChatOffer />} />

      <Route path="/notifications" element={<Notifications />} />
      <Route path="/notifications/empty" element={<NotificationEmpty />} />

      {/* Protected Client Routes */}
      <Route 
        path="/planner" 
        element={ClientLayout ? <ClientLayout isAuthenticated={true} userRole="client" /> : <div>Loading...</div>}
      >
        <Route index element={<PlannerList />} />
        <Route path="create" element={<PlannerCreate />} />
        <Route path="dashboard" element={<ClientDashboard />} />
        <Route path="tasks" element={<PlannerTasks />} />
        <Route path="empty" element={<PlannerEmpty />} />
        <Route path="task-modal" element={<PlannerTaskModal />} />
      </Route>

      {/* Fallback 404 Route */}
      <Route path="*" element={<div>Page Not Found</div>} />
    </Routes>
  );
};

export default AppRoutes;
