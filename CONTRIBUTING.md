# Contributing to LabelLens

Thank you for your interest in contributing to LabelLens! This document provides guidelines and best practices for contributing to the project.

## 📝 Code of Conduct

Please note that this project follows the [Contributor Covenant](https://www.contributor-covenant.org/) Code of Conduct. By participating, you are expected to uphold this code.

## 🤔 How Can I Contribute?

### Reporting Bugs

1. **Search existing issues** to check if the bug has already been reported
2. **Create a new issue** with:
   - Clear, descriptive title
   - Steps to reproduce the bug
   - Expected vs actual behavior
   - Screenshots or error messages (if applicable)
   - Environment information (OS, browser, Node.js version)

### Suggesting Features

1. **Search existing issues** for similar feature requests
2. **Create a new issue** with:
   - Clear description of the proposed feature
   - Use cases and benefits
   - Any implementation ideas you have

### Submitting Pull Requests

1. **Fork the repository** and create your branch from `main`
2. **Follow the development guidelines** below
3. **Write tests** for your changes
4. **Update documentation** if needed
5. **Submit your PR** with a clear description

## 🛠️ Development Setup

### Prerequisites
- Node.js 18+
- npm 9+
- Angular CLI 22.1.8

### Installation
```bash
git clone https://github.com/yourusername/label-lens.git
cd label-lens
npm install
```

### Running the Application
```bash
ng serve
```

Visit `http://localhost:4200/` to see your changes.

## 📋 Development Guidelines

### Code Style
- Follow **Angular style guide** ([official guide](https://angular.io/guide/styleguide))
- Use **TypeScript strict mode** (`strict: true`)
- Follow **Prettier** formatting (configured in `.prettierrc`)

### Component Structure
```typescript
// Recommended component structure
@Component({
  selector: 'app-component-name',
  templateUrl: './component-name.component.html',
  styleUrls: ['./component-name.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ComponentNameComponent {
  // Minimal public properties
  // Private state with _prefix
  private _data: DataType;
  
  constructor(private dataService: DataService) {}
  
  // Public methods first
  public action(): void {
    this._internalMethod();
  }
  
  // Private methods after
  private _internalMethod(): void {
    // Implementation
  }
}
```

### Service Patterns
- Use **dependency injection** for services
- Implement **interfaces** for service contracts
- Follow **single responsibility principle**

### State Management
- Use **RxJS** for asynchronous operations
- Implement **smart/dumb component pattern**
- Consider **NgRx** for complex state management

### Testing
```bash
# Run unit tests
ng test

# Run specific test file
ng test --include='**/component.spec.ts'
```

### Building
```bash
# Development build
ng build

# Production build
ng build --configuration production
```

## 📝 Documentation

### Updating Documentation
- Update **README.md** for major changes
- Add entries to **CHANGELOG.md**
- Document new features in **AGENTS.md**

### Commit Messages
Follow the [Conventional Commits](https://www.conventionalcommits.org/) format:
- `feat:` for new features
- `fix:` for bug fixes
- `docs:` for documentation changes
- `style:` for code formatting
- `refactor:` for code refactoring
- `test:` for test additions

## 🔍 Code Review Process

1. **Self-review** your code before submitting
2. **Address feedback** promptly and thoroughly
3. **Be open to suggestions** and improvements
4. **Test your changes** thoroughly before final review

## 📊 Project Structure

```
label-lens/
├── src/
│   ├── app/
│   │   ├── components/      # Reusable UI components
│   │   ├── data/            # Data services and models
│   │   ├── foods/           # Food-related functionality
│   │   ├── i18n/            # Internationalization
│   │   ├── label/           # Core labeling logic
│   │   ├── lib/             # Utility libraries
│   │   ├── myths/           # Myth-related content
│   │   └── saved/           # State management
├── .angular/
├── dist/
└── ...
```

## 📞 Communication

- **GitHub Issues**: For bug reports and feature requests
- **Discussions**: For general questions and ideas
- **Slack/Discord**: For real-time communication (if available)

## 🎯 Getting Started with Your First Contribution

1. **Find a good first issue** (labeled "good first issue")
2. **Comment on the issue** to indicate you're working on it
3. **Follow the development setup** above
4. **Implement your solution** following the guidelines
5. **Submit a PR** with clear description

## 📜 License

By contributing to LabelLens, you agree that your contributions will be licensed under the [MIT License](LICENSE).
