import { Helmet } from 'react-helmet-async';
import { Link, useParams } from 'react-router-dom';
import { careersJobs } from '../data/careers';
import { CONTACT_EMAIL, COMPANY_NAME } from '../data/company';
import { PageHead } from './page-head';
import './careers.css';

const applyHref = job => `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(`Application for ${job.title} - VCampus`)}`;

function JobMeta({ job }) {
  return <div className="career-meta"><span>{job.department}</span><span>{job.location}</span><span>{job.workMode}</span><span>{job.type}</span><span>{job.experience}</span></div>;
}

export function CareersPage() {
  return <main className="careers-page">
    <PageHead title="Careers at VCampus | Open Jobs in India" description="Explore open jobs at VCampus in Chennai and remote India. View eligibility, responsibilities, skills and apply online." breadcrumbItems={[{name:'Home',path:'/'},{name:'Careers',path:'/careers'}]} />
    <section className="careers-hero"><div className="eyebrow">CAREERS AT V CAMPUS</div><h1>Build the future of campus placements.</h1><p>Join the team creating AI-powered placement, assessment and employer workflows for institutions across India.</p></section>
    <section className="careers-list" aria-label="Open positions"><div className="careers-list-head"><h2>Open positions</h2><p>{careersJobs.length} roles currently open</p></div>
      {careersJobs.map(job => <article className="career-card" key={job.slug}><div><h3><Link to={`/careers/${job.slug}`}>{job.title}</Link></h3><JobMeta job={job}/><p>{job.summary}</p><p className="career-eligibility"><strong>Eligibility:</strong> {job.eligibility}</p></div><Link className="career-button" to={`/careers/${job.slug}`}>View job</Link></article>)}
    </section>
  </main>;
}

export function CareerJobPage() {
  const { slug } = useParams();
  const job = careersJobs.find(item => item.slug === slug);
  if (!job) return <main className="careers-page"><section className="careers-hero"><h1>Job not found</h1><p>This position may have closed.</p><Link className="career-button" to="/careers">View open positions</Link></section></main>;
  const description = `${job.summary} Eligibility: ${job.eligibility} Responsibilities: ${job.responsibilities.join('; ')}. Skills: ${job.skills.join(', ')}.`;
  const jsonLd = {
    '@context': 'https://schema.org', '@type': 'JobPosting', title: job.title, description,
    datePosted: '2027-01-02', validThrough: '2027-03-31T23:59:59+05:30', employmentType: job.type === 'Internship' ? 'INTERN' : 'FULL_TIME',
    hiringOrganization: { '@type': 'Organization', name: COMPANY_NAME, sameAs: 'https://www.vcampus.si', logo: 'https://www.vcampus.si/vcampus-logo.jpg' },
    jobLocation: { '@type': 'Place', address: { '@type': 'PostalAddress', addressLocality: job.location.includes('Chennai') ? 'Chennai' : 'India', addressRegion: job.location.includes('Chennai') ? 'Tamil Nadu' : 'India', addressCountry: 'IN' } },
    applicantLocationRequirements: { '@type': 'Country', name: 'India' },
    ...(job.workMode === 'Remote' ? { jobLocationType: 'TELECOMMUTE' } : {}),
    qualifications: job.eligibility, skills: job.skills.join(', '), experienceRequirements: job.experience,
  };
  return <main className="careers-page">
    <PageHead title={`${job.title} Job in ${job.location} | VCampus Careers`} description={description} breadcrumbItems={[{name:'Home',path:'/'},{name:'Careers',path:'/careers'},{name:job.title,path:`/careers/${job.slug}`}]} />
    <Helmet><script type="application/ld+json">{JSON.stringify(jsonLd)}</script></Helmet>
    <article className="career-detail"><Link className="career-back" to="/careers">← All open positions</Link><div className="eyebrow">{job.department.toUpperCase()}</div><h1>{job.title}</h1><JobMeta job={job}/><p className="career-lead">{job.summary}</p>
      <section><h2>Eligibility</h2><p>{job.eligibility}</p></section>
      <section><h2>Responsibilities</h2><ul>{job.responsibilities.map(item => <li key={item}>{item}</li>)}</ul></section>
      <section><h2>Skills</h2><div className="career-skills">{job.skills.map(skill => <span key={skill}>{skill}</span>)}</div></section>
      <section><h2>Job details</h2><dl className="career-details"><div><dt>Location</dt><dd>{job.location}</dd></div><div><dt>Work mode</dt><dd>{job.workMode}</dd></div><div><dt>Employment type</dt><dd>{job.type}</dd></div><div><dt>Experience</dt><dd>{job.experience}</dd></div></dl></section>
      <a className="career-button career-apply" href={applyHref(job)}>Apply now</a>
    </article>
  </main>;
}
