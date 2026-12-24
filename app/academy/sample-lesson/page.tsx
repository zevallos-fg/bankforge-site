import type { Metadata } from 'next';
import Link from 'next/link';
import { PageIntro } from '@/app/components/PageIntro';

/**
 * /academy/sample-lesson -- Lesson 1 of the foundation class, free to read (GTM8.B.3, GO
 * d65c13b3). Lesson 1 is communication, taught with the sandwich-instructions exercise
 * (D-RES2-44). Shape from GTM8.M.4: the problem in an outside expert's words, what our own work
 * showed, the method, an exercise, something to keep, five questions.
 * Quotes read at their source on 2026-12-22. The log count is a word search over the build
 * log the same day; the query is in the leg report.
 */
export const metadata: Metadata = {
  title: 'Lesson 1: Give AI the context it needs (free to read)',
  description:
    'The first lesson of AI in Regulated Industries, free to read: why AI fills gaps with guesses, a sandwich exercise that shows it, and a one-page brief to use on your next task.',
  alternates: { canonical: '/academy/sample-lesson' },
};

const brief = [
  { part: 'Goal', ask: 'What do you need, and who will use it?', example: 'A half-page summary of our new gifts policy for branch managers.' },
  { part: 'Context', ask: 'What would a new colleague not know?', example: 'The policy changed on one point: gifts are now logged before they are accepted. Managers know the old version.' },
  { part: 'Source', ask: 'What should it work from, and nothing else?', example: 'Use only the attached policy. If the policy does not say, write “the policy does not say”.' },
  { part: 'Limits', ask: 'What must it not do?', example: 'Do not give an opinion on whether the policy meets any rule. Do not name anyone.' },
  { part: 'Done', ask: 'How will you know it is finished?', example: 'Every sentence points to a section number in the policy.' },
];

const quiz = [
  { q: 'You ask AI to “summarize the policy” and it leaves out the one change that matters. What went wrong first?', a: 'The request. It never said that something changed, or who the summary was for.' },
  { q: 'What is the risk when a request has a gap in it?', a: 'The AI usually fills the gap with something that sounds right, and does not tell you it guessed.' },
  { q: 'Which part of the brief tells the AI what to do when the source is silent?', a: 'Source. Tell it to say so, instead of filling in an answer.' },
  { q: 'How can you test a brief before you use it?', a: 'Give it to a colleague who does not know the task. If they have to ask you something, the brief is missing it.' },
  { q: 'Your brief is complete. Can you use the answer without checking it?', a: 'No. A good brief removes guesses caused by missing information. It does not make the answer correct. Module 2 is about checking.' },
];

const h2 = 'text-2xl text-bf-navy-deep';
const display = { fontFamily: 'var(--font-display)' };

export default function SampleLessonPage() {
  return (
    <>
      <PageIntro
        eyebrow="Academy · Lesson 1 · Free to read"
        title="Give AI the context it needs"
        lede="AI only knows what you tell it. This lesson shows you what your instructions leave out, and gives you a one-page brief to fix it."
      />

      <article className="bg-white px-6 py-14">
        <div className="mx-auto max-w-3xl space-y-12 text-base leading-relaxed text-gray-700">
          <section className="space-y-4">
            <h2 className={h2} style={display}>
              Start with a sandwich
            </h2>
            <p>
              Take a sheet of paper. Write instructions for making a peanut butter and jelly
              sandwich. Then hand them to someone and ask them to do exactly what the page says, and
              nothing it does not say.
            </p>
            <p>
              Most people write something like “put the peanut butter on the bread”. The person
              following it puts the closed jar on top of the loaf. Nobody told them to open the jar,
              take out two slices, or use a knife.
            </p>
            <p>
              You did not forget those steps. They were so obvious to you that you never noticed
              leaving them out. The same thing happens when you ask AI for help.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className={h2} style={display}>
              The problem, in an AI maker’s words
            </h2>
            <p>
              Anthropic, which makes the AI model Claude, tells its users: “Think of Claude as a
              brilliant but new employee who lacks context on your norms and workflows.” It also
              gives a test: “Show your prompt to a colleague with minimal context on the task and ask
              them to follow it.”
            </p>
            <p className="text-sm text-gray-500">
              Source:{' '}
              <a
                href="https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices"
                className="text-bf-navy underline"
              >
                Anthropic’s guide to writing prompts
              </a>
              , read December 22, 2026.
            </p>
            <p>
              There is one difference between AI and the person with the jar. The person looks
              puzzled. AI usually does not. It fills the gap with whatever sounds right and carries
              on, so you may never learn that it guessed.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className={h2} style={display}>
              What happened in our own work
            </h2>
            <p>
              We build our products with AI, and we keep a log of what goes wrong and what we learn.
              On December 22, 2026 it held 909 entries going back to July. Some form of “assume” or
              “infer” appears in 85 of them. That is a word search and not a careful count, so we
              read 20 of the 85. In most of them the AI had filled a gap with a guess, then carried
              on as if it knew.
            </p>
            <p>
              What helped was dull. We write the task down before we start, including what “finished”
              means, and the written version travels with the work.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className={h2} style={display}>
              The method: a five-part brief
            </h2>
            <p>
              Here is a request most of us have typed: “Summarize our new gifts policy.” And here is
              the same request with nothing left to guess. The firm and the policy are invented.
            </p>
            <dl className="divide-y divide-gray-200 border-y border-gray-200">
              {brief.map((b) => (
                <div key={b.part} className="grid gap-2 py-4 md:grid-cols-[7rem_1fr]">
                  <dt className="font-medium text-bf-navy-deep">{b.part}</dt>
                  <dd>
                    <span className="block text-gray-600">{b.ask}</span>
                    <span className="mt-1 block text-bf-navy-deep">{b.example}</span>
                  </dd>
                </div>
              ))}
            </dl>
            <p>
              Before you paste anything in, check that your firm allows that tool for that document.
              Leave out client information unless your firm has approved it.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className={h2} style={display}>
              Your turn
            </h2>
            <ol className="list-decimal space-y-3 pl-5">
              <li>Pick a small task you would give AI this week. Use a public document.</li>
              <li>Ask for it the way you normally would, and save the answer.</li>
              <li>Write the five-part brief for the same task. Keep it to one page.</li>
              <li>Hand the brief to a colleague. Write down every question they ask you.</li>
              <li>Add the answers to the brief, then run it in a new chat.</li>
              <li>Compare the two answers. Mark each place where the first one guessed.</li>
            </ol>
            <p>
              Keep the brief. It is the first document in your own file, and next time you change
              only the parts that are different.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className={h2} style={display}>
              Why this matters at a regulated firm
            </h2>
            <p>
              Using AI does not change which rules apply. FINRA told its member firms in June 2024
              that its rules apply when they use AI “just as they apply when member firms use any
              other technology or tool.” A written brief also gives you something to show: what you
              asked for, what it was based on, and what you told the AI not to do.
            </p>
            <p className="text-sm text-gray-500">
              Source:{' '}
              <a href="https://www.finra.org/rules-guidance/notices/24-09" className="text-bf-navy underline">
                FINRA Regulatory Notice 24-09
              </a>
              , read December 22, 2026. FINRA’s rules cover broker-dealers. If you work at an
              adviser, ask your compliance officer which rules apply to you.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className={h2} style={display}>
              Five questions
            </h2>
            <p>Answer each one before you open it.</p>
            <div className="divide-y divide-gray-200 border-y border-gray-200">
              {quiz.map((x) => (
                <details key={x.q} className="py-4">
                  <summary className="cursor-pointer font-medium text-bf-navy-deep">{x.q}</summary>
                  <p className="mt-2 text-gray-600">{x.a}</p>
                </details>
              ))}
            </div>
          </section>

          <section className="space-y-4 rounded-xl bg-bf-slate p-6">
            <h2 className="text-xl text-bf-navy-deep" style={display}>
              Next: check the answer
            </h2>
            <p>
              A good brief gets you a better first answer. Module 2 shows you how to find out whether
              it is right. The class is not open yet.
            </p>
            <Link
              href="/academy#apply"
              className="inline-block rounded-lg bg-bf-navy px-6 py-3 text-sm font-medium text-white hover:opacity-90 transition-opacity"
            >
              Tell me when the class opens
            </Link>
            <p className="text-sm text-gray-500">
              This lesson is general education. It is not legal or compliance advice.
            </p>
          </section>
        </div>
      </article>
    </>
  );
}
