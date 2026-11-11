import { Link } from 'react-router-dom';
import { ArrowRight } from './brand-marks';
import { Button } from './ui/button';

export function FeatureRibbon() {
  return <section className="feature-ribbon" aria-labelledby="feature-ribbon-title">
    <div className="ribbon-heading">
      <h2 id="feature-ribbon-title">More possibilities.<br/><span>One connected platform.</span></h2>
      <p>See how v campus fits into your institution’s rollout, access and integration plans.</p>
      <Button asChild variant="outline"><Link to="/implementation">Explore implementation <ArrowRight/></Link></Button>
    </div>
  </section>;
}
