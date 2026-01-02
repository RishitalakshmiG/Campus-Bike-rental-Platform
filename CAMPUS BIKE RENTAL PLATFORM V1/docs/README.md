# Documentation

## Project Overview

Campus Bike Rental Platform is a full-stack web application designed to manage bike rentals on campus.

## Architecture

### Frontend Structure

- **App**: Main application entry point
- **Pages**: Page components for different routes
- **Components**: Reusable UI components
- **Services**: API communication layer
- **Hooks**: Custom React hooks for state management
- **Types**: TypeScript type definitions
- **Utils**: Helper functions and constants
- **Styles**: Global styles and theme configuration

### Component Organization

- `common/`: General-purpose components (Button, Modal, Loader)
- `layout/`: Layout components (Navbar, Sidebar, Footer)
- `bike/`: Bike-related components
- `account/`: Account and wallet components

## Services

- `api.ts`: Base API configuration
- `auth.service.ts`: Authentication endpoints
- `ride.service.ts`: Ride management endpoints
- `payment.service.ts`: Payment and wallet endpoints

## Custom Hooks

- `useAuth`: Authentication state management
- `useRide`: Ride state management
- `useWallet`: Wallet and payment state management

## Data Types

All TypeScript interfaces are defined in the `types/` directory:
- `bike.ts`: Bike data structure
- `user.ts`: User data structure
- `ride.ts`: Ride data structure
