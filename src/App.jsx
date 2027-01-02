import { CareerFeaturePage } from './components/career-ecosystem';
import { careerFeatures } from './data/career-ecosystem';
import { Analytics } from '@vercel/analytics/react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { Layout } from './components/layout';
import { HomePage } from './components/home-page';
import { PlacementAgentPage, placementAgentPath } from './components/placement-agent';
import { PlacementSentimentPage } from './components/placement-sentiment';
import { GroupDiscussionsPage } from './components/group-discussions';
import { PortfolioPage } from './components/portfolio';
import { portfolioDestinations } from './data/portfolio';
import { CareerIntelligencePage } from './components/career-intelligence-page';
import { modules } from './data/modules';
import pages from './data/pages.json';
import { audiences } from './data/site-content';
import { AudiencePage, AboutPage, ImplementationPage, ResourcesPage, BlogsPage } from './components/site-pages';
import { EnquiryPage } from './components/enquiry-page';
import { CareersPage, CareerJobPage } from './components/careers';
import { ModulePageLayout, NotFound } from './components/module-page-layout';
import './components/ai-studio.css';

export default function App(){
 return <><Layout modules={modules} pages={pages}>{({onDemo,onPolicy})=><Routes>
  <Route path="/" element={<HomePage onDemo={onDemo}/>}/>
  {careerFeatures.map(feature=><Route key={feature.path} path={feature.path} element={<CareerFeaturePage feature={feature}/>}/>)}
  <Route path={placementAgentPath} element={<PlacementAgentPage/>}/>
  <Route path="/placement-sentiment-360" element={<PlacementSentimentPage/>}/>
  <Route path="/solutions/ai-group-discussions" element={<GroupDiscussionsPage/>}/>
  {portfolioDestinations.map(page=><Route key={page.path} path={page.path} element={<PortfolioPage page={page}/>}/>)}
  {pages.map(page=><Route key={page.path} path={page.path} element={<ModulePageLayout page={page} onDemo={onDemo}/>}/>)}
  {audiences.map(page=><Route key={page.path} path={page.path} element={<AudiencePage page={page}/>}/>)}
  <Route path="/career-intelligence" element={<CareerIntelligencePage onDemo={onDemo}/>}/>
  <Route path="/about" element={<AboutPage/>}/>
  <Route path="/implementation" element={<ImplementationPage/>}/>
  <Route path="/faq" element={<Navigate to="/#footer-faq" replace/>}/>
  <Route path="/blogs" element={<BlogsPage/>}/>
  <Route path="/resources" element={<ResourcesPage/>}/>
  <Route path="/careers" element={<CareersPage/>}/>
  <Route path="/careers/:slug" element={<CareerJobPage/>}/>
  <Route path="/contact" element={<EnquiryPage key="contact" onPolicy={()=>onPolicy()}/>}/>
  <Route path="/book-demo" element={<EnquiryPage key="demo" demo onPolicy={()=>onPolicy()}/>}/>
  <Route path="*" element={<NotFound/>}/>
 </Routes>}</Layout><Analytics/></>;
}
