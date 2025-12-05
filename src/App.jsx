import { Route, Routes } from 'react-router-dom'
import Layout from './layout/Layout'
import Homepage from './pages/Homepage'
import CounsellorPortal from './pages/Counsellorpage'
import RegistrationPage from './pages/Registrationpage'
import UpcomingSessions from "./pages/UpcomingSessions";
import CriticalStudents from "./pages/CriticalStudents";
import PreviousSessions from "./pages/PreviousSessions";
import FeedbackPage from "./pages/FeedbackPage";
import { Toaster } from 'react-hot-toast'
import { Loginpage } from './pages/Loginpage'
import StudentForm from './pages/StudentForm'
import CollegeForm from './pages/AdminForm'
import StudentDashboard from './pages/StudentDashboard'
// import AdminDashboard from './pages/AdminDashboard'
import SuperAdminDashboard from './pages/SuperadminDashboard'
import MoodTracker from './pages/MoodTracker'
import Assessment from './pages/Assessment'
import { CommunitySection } from './pages/CommunitySection'
import { StudentBook } from './pages/StudentBook'
import { Buddybot } from './pages/Buddybot'
import { Resources } from './pages/Resources'
import { MoodAnalytics } from './pages/MoodAnalytics'
import { JournalPage } from './pages/JournalPage'
import IQACLayout from "./layout/IQACLayout";
import Dashboard from "./pages/Dashboard";
import StudentCare from "./pages/StudentCare";
import CommunityInsights from "./pages/CommunityInsights";
import Counsellors from "./pages/Counsellors";
import AddCounsellor from "./pages/AddCounsellor";
import CounsellorProfile from "./pages/CounsellorProfile";
import Notifications from "./pages/Notifications";




export const App = () => {
  return (
    <div className='w-full h-screen'>
      <Routes>
        {/* IQAC ADMIN DASHBOARD ROUTES */}
        {/* IQAC Admin Dashboard */}
        {/* IQAC ROUTES */}
<Route path="/iqac/dashboard" element={<IQACLayout><Dashboard /></IQACLayout>} />
<Route path="/iqac/student-care" element={<IQACLayout><StudentCare /></IQACLayout>} />
<Route path="/iqac/community" element={<IQACLayout><CommunityInsights /></IQACLayout>} />
<Route path="/iqac/counsellors" element={<IQACLayout><Counsellors /></IQACLayout>} />
<Route path="/iqac/add-counsellor" element={<IQACLayout><AddCounsellor /></IQACLayout>} />
<Route path="/iqac/counsellor/:id" element={<IQACLayout><CounsellorProfile /></IQACLayout>} />
<Route path="/iqac/notifications" element={<IQACLayout><Notifications /></IQACLayout>} />


       
        {/* MAIN ROUTES */}
        <Route path="/" element={<Layout><Homepage /></Layout>} />
        <Route path="/login" element={<Layout><Loginpage /></Layout>} />
        <Route path="/register" element={<Layout><RegistrationPage /></Layout>} />
        {/* <Route path="/admin-dashboard" element={<Layout><AdminDashboard /></Layout>} /> */}
        <Route path="/counsellor-dashboard" element={<Layout><CounsellorPortal /></Layout>} />
        <Route path="/tech-team-dashboard" element={<Layout><SuperAdminDashboard /></Layout>} />
        <Route path="/student-form" element={<StudentForm />} />
        <Route path="/admin-form" element={<CollegeForm />} />
        <Route path='/student-dashboard' element={<StudentDashboard />} />

        {/* feature */}
        <Route path="/counsellor/upcoming" element={<UpcomingSessions />} />
        <Route path="/counsellor/feedback" element={<FeedbackPage />} />
        <Route path="/counsellor/previoussessions" element={<PreviousSessions />} />
        <Route path="/counsellor/critical" element={<CriticalStudents />} />
        <Route path='/mood' element={<MoodTracker />} />
        <Route path='/test' element={<Assessment />} />
        <Route path='/community' element={<CommunitySection />} />
        <Route path='/counsellor' element={<StudentBook />} />
        <Route path='/buddy' element={<Buddybot />} />
        <Route path='/resources' element={<Resources />} />
        <Route path='/analytics' element={<MoodAnalytics />} />
        <Route path='/journal' element={<JournalPage />} />
      </Routes>
      <Toaster />
    </div>
  )
}

