import { InsightCards } from '../../components/home/closing-sections';

export const metadata = {
  "title": "Blog",
  "description": "Practical digital marketing articles from MS Digital Media.",
  "openGraph": {
    "title": "Blog",
    "description": "Practical digital marketing articles from MS Digital Media."
  }
};

export default function Page() {
  return (
    <>
<section className="mp-intro wrap">
  <p className="mp-kicker">Blog</p><h1>Ideas you can put to work.</h1><p className="mp-lead">Straightforward guides to search, paid social and website copy for growing businesses.</p>
</section><InsightCards />
    </>
  );
}
