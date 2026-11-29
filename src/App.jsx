import { HashRouter as Router, Route, Routes } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import PageNotFound from './lib/PageNotFound';
import ScrollToTop from './components/ScrollToTop';
import Home from '@/pages/Home';
import CaseStudyUserCreation from '@/pages/CaseStudyUserCreation';
import CaseStudyUserCreationDoubleDiamond from '@/pages/CaseStudyUserCreationDoubleDiamond';
import CaseStudyDevHub from '@/pages/CaseStudyDevHub';
import CaseStudySdarim from '@/pages/CaseStudySdarim';
import CaseStudyInSightec from '@/pages/CaseStudyInSightec';
import DesignSystem from '@/pages/DesignSystem';
import Resume from '@/pages/Resume';

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Router>
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/case-study/user-creation" element={<CaseStudyUserCreation />} />
          <Route path="/case-study/user-creation-double-diamond" element={<CaseStudyUserCreationDoubleDiamond />} />
          <Route path="/case-study/dev-hub" element={<CaseStudyDevHub />} />
          <Route path="/case-study/sdarim" element={<CaseStudySdarim />} />
          <Route path="/case-study/insightec" element={<CaseStudyInSightec />} />
          <Route path="/design-system" element={<DesignSystem />} />
          <Route path="/resume" element={<Resume />} />
          <Route path="/cv" element={<Resume />} />
          <Route path="*" element={<PageNotFound />} />
        </Routes>
      </Router>
    </MotionConfig>
  );
}

export default App
