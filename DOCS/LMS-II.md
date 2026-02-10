# EduTrack LMS

A comprehensive Learning Management System built with Tauri (v2) and React (v18), rusqlite, React, lucide-react and Tailwind CSS, designed for curriculum-based education with interactive quizzes and hierarchical content organization.

## Features

- **Hierarchical Curriculum Navigation**: Navigate through Classes → Subjects → Strands → Sub-Strands → Content Standards → Indicators
- **Interactive Learning Content**: Rich content display for each learning indicator (Use slider)
- **Quiz System**: Multiple-choice quizzes with instant feedback and scoring
- **Responsive Design**: Mobile-friendly interface that works on all devices
- **Modern UI**: Clean, professional interface built with Tailwind CSS
- **Component-Based Architecture**: Modular React components for easy maintenance and extension

## Project Structure

```
src/
├── components/
│   ├── Header.js                 # Navigation header
│   ├── Sidebar.js               # Curriculum navigation sidebar
│   ├── SelectDropdown.js        # Reusable dropdown component
│   ├── MainContent.js           # Main content area coordinator
│   ├── WelcomeScreen.js         # Initial welcome screen
│   ├── LearningContent.js       # Learning content display
│   ├── Quiz.js                  # Quiz container component
│   ├── QuizQuestion.js          # Individual quiz question
│   └── Footer.js                # Application footer
├── data/
│   └── curriculumData.js        # Sample curriculum data structure (Will decide whether to use pure js or json)
├── App.js                       # Main application component
├── App.css                      # Global styles and Tailwind imports
└── index.js                     # Application entry point
```

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd edutrack-lms
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

## Usage

### Navigation
1. Select a **Class** from the dropdown in the sidebar
2. Choose a **Subject** within that class
3. Select a **Strand** within the subject
4. Pick a **Sub-Strand** within the strand
5. Choose a **Content Standard** within the sub-strand
6. Finally, select an **Indicator** to view learning content

### Learning Content
- Each indicator contains detailed learning content
- Click "Take Quiz" to test your understanding (if available)
- Navigate back to the dashboard at any time using the header

### Quiz System
- Answer multiple-choice questions by clicking on options
- Submit your quiz to see results
- View correct answers highlighted in green
- Retake quizzes as many times as needed

## Customization

### Adding New Content
Modify the `curriculumData.js` file to add new:
- Classes
- Subjects
- Strands and Sub-Strands
- Content Standards
- Indicators with learning content and quizzes

### Styling
The application uses Tailwind CSS for styling. Key style classes are defined in:
- `App.css` for custom styles
- `tailwind.config.js` for Tailwind configuration

### Component Extension
Each component is modular and can be easily extended:
- Add new props to existing components
- Create new components in the `components/` directory
- Import and use components in parent components

## Data Structure

level > subject > strand > sub-strand > content-standard > indicator
Basic 7
English - [Strand 1: Reading and Writing | Sub-Strand 1: Reading | Sub-Strand 2: Writing] [Content Standard 1: Reading Comprehension | Content Standard 2: Writing Comprehension] [Indicator 1: Reading Comprehension | Indicator 2: Writing Comprehension]
[Strand 2: Oral Communication | Sub-Strand 1: Listening | Sub-Strand 2: Speaking] [Content Standard 1: Listening Comprehension | Content Standard 2: Speaking Comprehension] [Indicator 1: Listening Comprehension | Indicator 2: Speaking Comprehension]

Mathematics - [Strand 1: Number Concepts | Sub-Strand 1: Whole Numbers | Sub-Strand 2: Fractions | Sub-Strand 3: Decimals] [Content Standard 1: Number Concepts | Content Standard 2: Operations with Fractions | Content Standard 3: Operations with Decimals] [Indicator 1: Number Concepts | Indicator 2: Operations with Fractions | Indicator 3: Operations with Decimals]

## Available Scripts

- `yarn start` - Runs the app in development mode
- `yarn build` - Builds the app for production
- `yarn test` - Launches the test runner
- `yarn run lint` - Runs ESLint to check code quality
- `yarn run lint:fix` - Fixes automatically fixable ESLint issues

## Dependencies

### Main Dependencies
- **React 18** - UI library
- **React DOM** - DOM bindings for React
- **Lucide React** - Icon library
- **Tailwind CSS** - Utility-first CSS framework

### Dev Dependencies
- **ESLint** - Code linting
- **Tailwind CSS Plugins** - Forms and typography plugins
- **PostCSS** - CSS processing
- **Autoprefixer** - CSS vendor prefixing

## Browser Support

This application supports all modern browsers including:
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Future Enhancements

- User authentication and profiles
- Progress tracking and analytics
- Course completion certificates
- Advanced quiz types (drag-and-drop, matching, etc.)
- Admin dashboard for content management