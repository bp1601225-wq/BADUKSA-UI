import { Route, Routes } from 'react-router-dom';
import AppLayout from '../components/layout/AppLayout';
import PublicLayout from '../components/layout/PublicLayout';
import About from '../pages/About';
import Academics from '../pages/Academics';
import Admissions from '../pages/Admissions';
import Apply from '../pages/Apply';
import Contact from '../pages/Contact';
import Dashboard from '../pages/Dashboard/Dashboard';
import DeliverablesManagement from '../pages/Deliverables/DeliverablesOverView';
import Home from '../pages/Home';
import Login from '../pages/Login/Login';
import NewsEvents from '../pages/NewsEvents';
import NotFound from '../pages/NotFound';
import PendingReview from '../pages/Reviews/PendingReviews';
import Reports from '../pages/Reports/Reports';
import SettingsScreen from '../pages/Settings/Settings';
import StaffInformation from '../pages/Staffs_Information/Staff_Information';
import StaffList from '../pages/Staffs_Information/StaffList';

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/auth" element={<Login />} />

      <Route element={<PublicLayout />}>
        <Route index element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="academics" element={<Academics />} />
        <Route path="admissions" element={<Admissions />} />
        <Route path="news-events" element={<NewsEvents />} />
        <Route path="contact" element={<Contact />} />
        <Route path="apply" element={<Apply />} />
        <Route path="portal/login" element={<Login />} />
      </Route>

      <Route element={<AppLayout />}>
        <Route path="/pending-review" element={<PendingReview />} />
        <Route path="/my-deliverables" element={<DeliverablesManagement />} />
        <Route path="/staff-information" element={<StaffInformation />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/staff-list" element={<StaffList />} />
        <Route path="/reports" element={<Reports />} />
        <Route path="/settings" element={<SettingsScreen />} />
      </Route>

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
