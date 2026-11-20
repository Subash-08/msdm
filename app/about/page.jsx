import WorkingProcess from '../../components/home/working-process';

export const metadata = {
  "title": "About",
  "description": "Meet the Chennai digital marketing team behind MS Digital Media and explore our approach.",
  "openGraph": {
    "title": "About",
    "description": "Meet the Chennai digital marketing team behind MS Digital Media and explore our approach."
  }
};

export default function Page() {
  return (
    <>
<section className="mp-intro wrap">
  <p className="mp-kicker">About</p><h1>A digital partner based in Chennai.</h1><p className="mp-lead">MS Digital Media is a Chennai-based digital marketing agency founded in 2024. We work with startups, local businesses and established brands across India.</p>
</section><section className="wrap mp-body"><div className="mp-editorial"><div><h2>How we use AI</h2><p>AI helps us research audiences, explore ideas and spot patterns. Our team sets the strategy, checks the facts and approves what goes live.</p></div><img src="/studio-photo.webp" alt="A person working at a laptop" width="1280" height="853" loading="lazy" /></div></section><WorkingProcess />
    </>
  );
}
