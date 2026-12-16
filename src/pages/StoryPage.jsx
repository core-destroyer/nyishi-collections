import { DokraStory } from '../components/DokraStory';
import { usePageMeta } from '../lib/usePageMeta';

export function StoryPage() {
  usePageMeta(
    'The Dokra story',
    'How Nyishi Collections pieces are cast by the 4,000-year-old Dokra lost-wax method.'
  );

  return (
    <div className="pt-6">
      <DokraStory />
    </div>
  );
}
