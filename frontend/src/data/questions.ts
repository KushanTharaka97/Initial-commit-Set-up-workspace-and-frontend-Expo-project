export type Question = {
  id: string;
  question: string;
  options: string[];
  correctAnswerIndex: number;
  description: string;
};

export const softwareEngineeringQuestions: Question[] = [
  {
    id: '1',
    question: 'Which principle states that objects in a program should be replaceable with instances of their subtypes without altering the correctness of that program?',
    options: [
      'Single Responsibility Principle',
      'Open/Closed Principle',
      'Liskov Substitution Principle',
      'Dependency Inversion Principle',
    ],
    correctAnswerIndex: 2,
    description: 'The Liskov Substitution Principle (LSP) ensures that a derived class does not affect the behavior of the base class it extends, maintaining expected program behavior.',
  },
  {
    id: '2',
    question: 'In Git, what is the command to create and switch to a new branch simultaneously?',
    options: [
      'git checkout -b <branch_name>',
      'git switch -c <branch_name>',
      'Both A and B',
      'git branch -n <branch_name>',
    ],
    correctAnswerIndex: 2,
    description: 'Both `git checkout -b` and the newer `git switch -c` command can be used to create a new branch and switch to it immediately.',
  },
  {
    id: '3',
    question: 'Which architectural pattern separates an application into three main logical components: the model, the view, and the controller?',
    options: [
      'Microservices',
      'MVC (Model-View-Controller)',
      'MVVM (Model-View-ViewModel)',
      'Event-Driven Architecture',
    ],
    correctAnswerIndex: 1,
    description: 'MVC separates the application into the Model (data/logic), View (UI), and Controller (handles user input), promoting a clean separation of concerns.',
  },
  {
    id: '4',
    question: 'What is the primary purpose of Continuous Integration (CI)?',
    options: [
      'To automate the deployment of applications to production.',
      'To automatically scale servers based on traffic.',
      'To frequently merge code changes into a central repository and run automated tests.',
      'To write code automatically using AI.',
    ],
    correctAnswerIndex: 2,
    description: 'CI aims to detect errors quickly by merging changes frequently and running automated tests, ensuring the main branch is always stable.',
  },
  {
    id: '5',
    question: 'In a REST API, which HTTP method is considered idempotent and is primarily used to update an existing resource completely?',
    options: [
      'POST',
      'PUT',
      'PATCH',
      'DELETE',
    ],
    correctAnswerIndex: 1,
    description: 'PUT is idempotent, meaning making multiple identical requests has the same effect as making a single request. It is typically used for full resource replacements.',
  },
];
