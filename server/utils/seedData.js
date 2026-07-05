export const demoUser = {
  name: 'Demo Student',
  email: 'demo@studysprint.com',
  password: 'password123',
  role: 'student'
};

/**
 * Returns demo projects linked to the seeded user.
 */
export function buildProjects(ownerId) {
  return [
    {
      title: 'MERN Portfolio Project',
      description: 'Build StudySprint Pro for the IU DLBCSPJWD01 submission.',
      category: 'Web Development',
      deadline: new Date('2026-07-15'),
      status: 'In Progress',
      owner: ownerId
    },
    {
      title: 'Academic Research Tracker',
      description: 'Collect sources, summarize findings, and prepare written analysis.',
      category: 'Research',
      deadline: new Date('2026-07-28'),
      status: 'Not Started',
      owner: ownerId
    }
  ];
}

/**
 * Returns demo tasks distributed across seeded projects.
 */
export function buildTasks(ownerId, projectIds) {
  return [
    {
      title: 'Create Express API foundation',
      description: 'Set up routes, controllers, middleware, and database models.',
      priority: 'High',
      status: 'Completed',
      deadline: new Date('2026-06-25'),
      project: projectIds[0],
      owner: ownerId
    },
    {
      title: 'Implement React dashboard',
      description: 'Build responsive cards, charts, filters, and CRUD screens.',
      priority: 'High',
      status: 'In Progress',
      deadline: new Date('2026-07-05'),
      project: projectIds[0],
      owner: ownerId
    },
    {
      title: 'Prepare research notes',
      description: 'Organize academic references for the written component.',
      priority: 'Medium',
      status: 'Pending',
      deadline: new Date('2026-07-20'),
      project: projectIds[1],
      owner: ownerId
    }
  ];
}

/**
 * Returns demo notes for the seeded projects.
 */
export function buildNotes(ownerId, projectIds) {
  return [
    {
      content: 'Confirm the API endpoints before recording the final walkthrough.',
      project: projectIds[0],
      owner: ownerId
    },
    {
      content: 'Add screenshots and installation instructions to the README.',
      project: projectIds[0],
      owner: ownerId
    },
    {
      content: 'Group research references by theme before writing the summary.',
      project: projectIds[1],
      owner: ownerId
    }
  ];
}
