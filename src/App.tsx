import { Route, Routes } from 'react-router';
import { services } from './config/services';
import { SiteLayout } from './layouts/SiteLayout';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { InternshipsPage } from './pages/InternshipsPage';
import { GuideFinalSemesterPage } from './pages/GuideFinalSemesterPage';
import { GuideGenuineInternshipPage } from './pages/GuideGenuineInternshipPage';
import { GuideInternshipModesPage } from './pages/GuideInternshipModesPage';
import { DisclaimerPage, PrivacyPage, TermsPage } from './pages/LegalPages';
import { NotFoundPage } from './pages/NotFoundPage';
import { RecruitmentPage } from './pages/RecruitmentPage';
import { ServiceDetailPage } from './pages/ServiceDetailPage';
import { ServicesPage } from './pages/ServicesPage';

/** All routes. URLs match the original site; each one is pre-rendered to <path>/index.html. */
export function App() {
  return (
    <Routes>
      <Route element={<SiteLayout />}>
        <Route index element={<HomePage />} />
        <Route path="about" element={<AboutPage />} />
        <Route path="services" element={<ServicesPage />} />
        {services.map((s) => (
          <Route key={s.slug} path={`services/${s.slug}`} element={<ServiceDetailPage service={s} />} />
        ))}
        <Route path="internships" element={<InternshipsPage />} />
        <Route path="recruitment" element={<RecruitmentPage />} />
        <Route path="contact" element={<ContactPage />} />
        <Route path="privacy-policy" element={<PrivacyPage />} />
        <Route path="terms" element={<TermsPage />} />
        <Route path="disclaimer" element={<DisclaimerPage />} />
        <Route path="guides/online-vs-offline-internship" element={<GuideInternshipModesPage />} />
        <Route path="guides/final-semester-internship" element={<GuideFinalSemesterPage />} />
        <Route path="guides/genuine-internship-checklist" element={<GuideGenuineInternshipPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
