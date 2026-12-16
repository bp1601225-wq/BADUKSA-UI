import { Route, Routes } from 'react-router-dom';
import AppLayout from '../components/layout/AppLayout';
import PublicLayout from '../components/layout/PublicLayout';
import Apply from '../pages/Public/Apply';
import Contact from '../pages/Public/Contact';
import Dashboard from '../pages/Dashboard/Dashboard';
import DeliverablesManagement from '../pages/Deliverables/DeliverablesOverView';
import Home from '../pages/Public/Home';
import Login from '../pages/Login/Login';
import NotFound from '../pages/NotFound';
import PendingReview from '../pages/Reviews/PendingReviews';
import Reports from '../pages/Reports/Reports';
import SettingsScreen from '../pages/Settings/Settings';
import StaffInformation from '../pages/Staffs_Information/Staff_Information';
import StaffList from '../pages/Staffs_Information/StaffList';
import Benefits from '../pages/Public/PlatFormBenefits';
import Modules from '../pages/Public/Academics';
import RegisterSchool from '../pages/Public/RegitserSchools';
import SchoolRegistrationSuccess from '../pages/Public/RegisterSucess';
import { ProtectedRoutes } from './ProtectedRoutes';
import Admissions from '../pages/Public/Admission/Admissions';
import AdmissionsApplication from '../pages/Public/Admission/Admissions';
import ChildrenAdmission from '../pages/Public/SubmitForChildren';
import AdmissionApplicationDetails from '../pages/Public/Admission/AdmissionApplicationSuccess';
import AdmissionTracking from '../pages/Public/Admission/AdmissionTracking';
import ClaimSchool from '../pages/Public/ClaimSchool';
import CreateParentPin from '../pages/Login/CreatePin';

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/auth" element={<Login />} />
      <Route path="/pin-registration" element={<CreateParentPin />} />
      

      <Route element={<PublicLayout />}>
        <Route index element={<Home />} />
        <Route path="/benefits" element={<Benefits />} />
        <Route path="/modules" element={<Modules />} />
        <Route path="/register" element={<RegisterSchool />} />

        <Route path="/admissions" element={<AdmissionsApplication />} />

        <Route path="/admissions-tracking" element={<AdmissionTracking />} />

        <Route path="/claim-school" element={<ClaimSchool />} />


        {/* <Route path="news-events" element={<NewsEvents />} /> */}
        <Route path="contact" element={<Contact />} />
        <Route path="apply" element={<Apply />} />






        {/* <Route path="portal/login" element={<Login />} /> */}

        <Route path="/registration-sucess" element={<SchoolRegistrationSuccess/>} />

        <Route path="/admission-application-success" element={<AdmissionApplicationDetails/>} />






      </Route>

      <Route element={<AppLayout />} 
      />

<Route
  path="/school/:id/admission"
  element={<ChildrenAdmission />}
/>

<Route element = {<ProtectedRoutes />}>
      <Route element={<AppLayout />}>
        <Route path="/pending-review" element={<PendingReview />} />
        <Route path="/my-deliverables" element={<DeliverablesManagement />} />
        <Route path="/staff-information" element={<StaffInformation />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/staff-list" element={<StaffList />} />
        <Route path="/reports" element={<Reports />} />
        <Route path="/settings" element={<SettingsScreen />} />
</Route>
      </Route>

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
