# Development Guidelines

## Code Standards

### TypeScript

- Use strict type checking
- Avoid `any` types when possible
- Define interfaces for data structures
- Use meaningful variable and function names

### React Components

- Use functional components with hooks
- Keep components small and focused
- Lift state up when needed
- Use custom hooks for reusable logic

### Naming Conventions

- Components: PascalCase (e.g., `BikeCard.tsx`)
- Functions: camelCase (e.g., `calculateRidePrice()`)
- Constants: UPPER_SNAKE_CASE (e.g., `RIDE_RATE_PER_MINUTE`)
- Files: Use the same case as exports

### File Organization

- Keep related files together
- Organize by feature/domain
- Use index files for exports when appropriate
- Keep utility functions in the `utils/` directory

## Git Workflow

1. Create a new branch for each feature
2. Write meaningful commit messages
3. Keep commits atomic and focused
4. Create pull requests for code review

## Testing

- Write unit tests for services and utilities
- Write component tests for complex components
- Aim for 80% code coverage
- Use descriptive test names

## Performance

- Minimize re-renders with React.memo when needed
- Use useCallback for event handlers
- Lazy load routes
- Optimize images and assets
