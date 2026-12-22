import { CAREERS } from '../data/careers';
import { DIMENSIONS, DIMENSION_ORDER } from '../data/dimensions';
import { QUIZ_QUESTIONS } from '../data/questions';
import {
  AnswerMap,
  AssessmentResult,
  Career,
  CareerMatch,
  DimensionId,
  DimensionScore,
  UserProfile,
} from '../types/aptitude';

const ARCHETYPE_PAIRS: Record<string, { title: string; summary: string }> = {
  'analytical+creative': {
    title: 'The Systems Designer',
    summary:
      'You bridge clear logic and original imagination. Rather than choosing between art and science, you excel at turning complex ideas into intuitive, memorable things people love using.',
  },
  'analytical+practical': {
    title: 'The Applied Builder',
    summary:
      'You like ideas best when you can test them in the real world. Combining deep troubleshooting with hands-on instinct prepares you for engineering, robotics, lab science, and high-skill technical trades.',
  },
  'analytical+people': {
    title: 'The Insightful Guide',
    summary:
      'You combine careful evidence with genuine human warmth. You stand out in healthcare, research communication, education, and roles where clear explanations help people make better choices.',
  },
  'analytical+enterprise': {
    title: 'The Strategic Problem Solver',
    summary:
      'You spot patterns fast and know how to turn insight into smart decisions. Product strategy, economics, analytics, law, and venture building naturally reward your blend of rigor and drive.',
  },
  'analytical+structured': {
    title: 'The Precision Architect',
    summary:
      'You bring calm accuracy to complex systems. Data science, software engineering, finance, cybersecurity, and aviation rely on thinkers who verify details and build things that last.',
  },
  'creative+practical': {
    title: 'The Tactile Maker',
    summary:
      'You think with both your eye and your hands. Industrial design, architecture, filmmaking, custom craft, and prototyping give you the joy of holding an original idea in physical space.',
  },
  'creative+people': {
    title: 'The Story & Experience Builder',
    summary:
      'You sense what moves people and turn it into stories, spaces, or lessons that stick. Design, media, journalism, counseling, and creative teaching play directly to your strengths.',
  },
  'creative+enterprise': {
    title: 'The Creative Catalyst',
    summary:
      'You do not just imagine fresh ideas—you want to launch them. Brand strategy, entrepreneurship, directing, and product leadership let you rally teams around bold original concepts.',
  },
  'creative+structured': {
    title: 'The Craft-Focused Designer',
    summary:
      'You pair vivid taste with real discipline. Architecture, editorial production, UX systems, and furniture design benefit from people who balance originality with clean execution.',
  },
  'practical+people': {
    title: 'The Hands-On Helper',
    summary:
      'You want to see the direct difference your effort makes for real people. Physical therapy, nursing, hands-on teaching, and community restoration put your practical energy to work where it matters most.',
  },
  'practical+enterprise': {
    title: 'The Field Leader',
    summary:
      'You learn by taking action and pulling people along with you. Leading technical crews, starting a craft or trades business, and managing real-world builds match your energetic style.',
  },
  'practical+structured': {
    title: 'The Master Technician',
    summary:
      'You take deep pride in doing concrete work safely, cleanly, and right the first time. Skilled trades, renewable installations, aviation maintenance, and lab operations value this reliability.',
  },
  'people+enterprise': {
    title: 'The Community Leader',
    summary:
      'You energize rooms, listen closely, and move groups toward shared goals. Civic leadership, nonprofit direction, law, teaching, and product management thrive on your human-centered drive.',
  },
  'people+structured': {
    title: 'The Steady Steward',
    summary:
      'You care deeply about people and protect the systems that support them. Healthcare, education, counseling, and public service depend on steady coordinators who follow through.',
  },
  'enterprise+structured': {
    title: 'The Operations Strategist',
    summary:
      'You turn ambitious plans into reliable momentum. Finance, law, project leadership, policy, and growing organizations rely on leaders who can both pitch a vision and balance the ledger.',
  },
};

function getArchetype(first: DimensionId, second: DimensionId) {
  const keyA = `${first}+${second}`;
  const keyB = `${second}+${first}`;
  return (
    ARCHETYPE_PAIRS[keyA] ||
    ARCHETYPE_PAIRS[keyB] || {
      title: 'The Versatile Explorer',
      summary:
        'Your strengths are remarkably balanced across multiple domains, giving you unusual flexibility to collaborate across fields and carve out a hybrid career path.',
    }
  );
}

function computeCosineSimilarity(
  userScores: Record<DimensionId, number>,
  careerProfile: Record<DimensionId, number>
): number {
  let dot = 0;
  let magU = 0;
  let magC = 0;

  // Slightly center user scores so differences in preference sharpen career ranking
  const vals = DIMENSION_ORDER.map((d) => userScores[d]);
  const mean = vals.reduce((a, b) => a + b, 0) / vals.length;

  for (const dim of DIMENSION_ORDER) {
    const u = Math.max(8, userScores[dim] - mean * 0.35 + 25);
    const c = careerProfile[dim];
    dot += u * c;
    magU += u * u;
    magC += c * c;
  }

  if (magU === 0 || magC === 0) return 60;
  const cosine = dot / (Math.sqrt(magU) * Math.sqrt(magC));
  // Also factor absolute alignment on the career's top 2 dimensions
  const topCareerDims = [...DIMENSION_ORDER].sort(
    (a, b) => careerProfile[b] - careerProfile[a]
  );
  const topAlignment =
    (userScores[topCareerDims[0]] + userScores[topCareerDims[1]]) / 200;

  const blended = cosine * 0.68 + topAlignment * 0.32;
  // Map smoothly into a realistic, motivating 52–98% range
  return Math.max(52, Math.min(98, Math.round(40 + blended * 58)));
}

function buildPersonalizedReason(
  career: Career,
  rankedDimensions: DimensionScore[],
  curiosity: UserProfile['curiosity']
): { reason: string; alignedDimensions: DimensionId[] } {
  const userTopThree = rankedDimensions.slice(0, 3).map((d) => d.id);
  const aligned = [...DIMENSION_ORDER]
    .sort((a, b) => {
      const scoreA =
        (career.profile[a] / 100) *
        (rankedDimensions.find((d) => d.id === a)?.score ?? 50);
      const scoreB =
        (career.profile[b] / 100) *
        (rankedDimensions.find((d) => d.id === b)?.score ?? 50);
      return scoreB - scoreA;
    })
    .slice(0, 2);

  const d1 = DIMENSIONS[aligned[0]].shortName;
  const d2 = DIMENSIONS[aligned[1]].shortName;
  const curiosityBonus =
    curiosity !== 'Open to Anything' && career.field === curiosity
      ? ` It also directly connects to your stated curiosity in ${curiosity}.`
      : '';

  const overlapNote =
    userTopThree.includes(aligned[0]) && userTopThree.includes(aligned[1])
      ? `Matches two of your standout strengths: ${d1} and ${d2}.`
      : `Draws heavily on your ${d1} (${rankedDimensions.find((d) => d.id === aligned[0])?.score ?? 0}%) and ${d2} (${rankedDimensions.find((d) => d.id === aligned[1])?.score ?? 0}%) aptitudes.`;

  return {
    reason: `${overlapNote}${curiosityBonus}`,
    alignedDimensions: aligned,
  };
}

export function calculateAssessmentResult(
  answers: AnswerMap,
  profile: UserProfile
): AssessmentResult {
  const rawTotals: Record<DimensionId, number> = {
    analytical: 0,
    creative: 0,
    practical: 0,
    people: 0,
    enterprise: 0,
    structured: 0,
  };
  const maxTotals: Record<DimensionId, number> = {
    analytical: 0,
    creative: 0,
    practical: 0,
    people: 0,
    enterprise: 0,
    structured: 0,
  };

  for (const question of QUIZ_QUESTIONS) {
    if (question.kind === 'likert') {
      const value = Number(answers[question.id] ?? 3);
      for (const dim of DIMENSION_ORDER) {
        const w = question.weights[dim] ?? 0;
        if (w > 0) {
          rawTotals[dim] += value * w;
          maxTotals[dim] += 5 * w;
        }
      }
    } else {
      const chosenId = answers[question.id];
      const chosen = question.options.find((o) => o.id === chosenId);
      // Max possible weight per dimension for this scenario question
      const maxWeightForDim: Record<DimensionId, number> = {
        analytical: 0,
        creative: 0,
        practical: 0,
        people: 0,
        enterprise: 0,
        structured: 0,
      };
      for (const opt of question.options) {
        for (const dim of DIMENSION_ORDER) {
          const w = opt.weights[dim] ?? 0;
          if (w > maxWeightForDim[dim]) {
            maxWeightForDim[dim] = w;
          }
        }
      }
      for (const dim of DIMENSION_ORDER) {
        if (maxWeightForDim[dim] > 0) {
          // Scale scenario weight onto a 4-point equivalent so scenarios meaningfully differentiate
          maxTotals[dim] += maxWeightForDim[dim] * 3.5;
          const chosenW = chosen?.weights[dim] ?? 0;
          rawTotals[dim] += chosenW * 3.5;
        }
      }
    }
  }

  const scores: Record<DimensionId, number> = {
    analytical: 0,
    creative: 0,
    practical: 0,
    people: 0,
    enterprise: 0,
    structured: 0,
  };

  for (const dim of DIMENSION_ORDER) {
    const ratio = maxTotals[dim] > 0 ? rawTotals[dim] / maxTotals[dim] : 0.5;
    // Normalize onto a 18–98 range so every dimension feels realistic and comparable
    scores[dim] = Math.max(18, Math.min(98, Math.round(ratio * 100)));
  }

  const rankedDimensions: DimensionScore[] = [...DIMENSION_ORDER]
    .sort((a, b) => scores[b] - scores[a])
    .map((id, idx) => ({
      id,
      score: scores[id],
      raw: Math.round(rawTotals[id] * 10) / 10,
      maxPossible: Math.round(maxTotals[id] * 10) / 10,
      rank: idx + 1,
    }));

  const archetype = getArchetype(
    rankedDimensions[0].id,
    rankedDimensions[1].id
  );

  const matches: CareerMatch[] = CAREERS.map((career) => {
    const baseMatch = computeCosineSimilarity(scores, career.profile);
    const curiosityBoost =
      profile.curiosity !== 'Open to Anything' &&
      career.field === profile.curiosity
        ? 3
        : 0;
    const matchPercent = Math.min(99, baseMatch + curiosityBoost);
    const { reason, alignedDimensions } = buildPersonalizedReason(
      career,
      rankedDimensions,
      profile.curiosity
    );
    return { career, matchPercent, reason, alignedDimensions };
  }).sort((a, b) => b.matchPercent - a.matchPercent);

  return {
    id: `attempt-${Date.now()}`,
    completedAt: new Date().toISOString(),
    profile,
    answers: { ...answers },
    scores,
    rankedDimensions,
    archetypeTitle: archetype.title,
    archetypeSummary: archetype.summary,
    topMatches: matches,
  };
}
