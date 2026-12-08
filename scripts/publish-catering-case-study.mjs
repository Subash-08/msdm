import 'dotenv/config';
import { MongoClient } from 'mongodb';
import { cateringCaseStudy } from '../content/catering-case-study.js';

// Updates only the case study explicitly replaced by the site owner.
if (!process.env.MONGODB_URI) {
  console.log('No database configured; the bundled case-study content will be used.');
} else {
  const client = new MongoClient(process.env.MONGODB_URI, { serverSelectionTimeoutMS: 5000 });
  try {
    await client.connect();
    const entries = client.db(process.env.MONGODB_DB || 'msdm').collection('entries');
    await entries.updateOne({ kind: 'case-study', slug: cateringCaseStudy.slug }, {
      $set: { ...cateringCaseStudy, kind: 'case-study', status: 'published', noindex: false, updatedAt: new Date() },
    }, { upsert: true });
    console.log('Published catering campaign at /case-study/' + cateringCaseStudy.slug + '/');
  } finally {
    await client.close();
  }
}
