# SocialConnect

A modern social media application built with React, TailwindCSS, and Context API.

## Features

- **User Authentication**: Register, login, and profile management
- **Social Feed**: View, create, and interact with posts
- **Social Interactions**: Like, comment, and share posts
- **User Profiles**: View and edit user profiles
- **Follow System**: Follow and unfollow users
- **Responsive Design**: Mobile-first approach with responsive UI
- **Dark Theme**: Modern glass-effect dark theme

## Tech Stack

- **React 18**: Core UI library
- **Vite**: Build tool and development server
- **React Router**: Client-side routing
- **Context API**: State management
- **TailwindCSS**: Utility-first CSS framework
- **Lucide React**: Icon library
- **Axios**: HTTP client for API requests

## Project Structure

```
SocialConnect
│
├── src/
│   ├── components/           # UI Components
│   │   ├── Auth/             # Authentication components
│   │   ├── Feed/             # Feed components
│   │   ├── Navigation/       # Navigation components
│   │   ├── Post/             # Post components
│   │   ├── Profile/          # Profile components
│   │   ├── Social/           # Social interaction components
│   │   ├── UI/               # Reusable UI components
│   │   └── Header.jsx        # App header
│   │
│   ├── contexts/             # Context providers
│   │   ├── UserContext.jsx   # User authentication and profile
│   │   ├── PostContext.jsx   # Post management
│   │   └── SocialContext.jsx # Social interactions
│   │
│   ├── services/             # API services
│   │   ├── api.js            # API configuration
│   │   ├── authService.js    # Authentication service
│   │   ├── postService.js    # Post service
│   │   └── userService.js    # User service
│   │
│   ├── utils/                # Utility functions
│   │
│   ├── App.jsx               # Main application component
│   ├── main.jsx              # Application entry point
│   └── index.css             # Global styles
│
├── public/                   # Static assets
│
└── docs/                     # Documentation
    ├── API.md                # API documentation
    ├── Components.md         # Component documentation
    └── Architecture.md       # Architecture documentation
```

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository
   ```bash
   git clone https://github.com/yourusername/socialconnect.git
   cd socialconnect
   ```

2. Install dependencies
   ```bash
   npm install
   # or
   yarn
   ```

3. Start the development server
   ```bash
   npm run dev
   # or
   yarn dev
   ```

4. Open your browser and navigate to `http://localhost:5173`

## Development

### Mock Data

During development, the application uses mock data stored in localStorage to simulate API responses. This allows for a complete user experience without requiring a backend.

To create a mock user account, click the "Register" button and fill out the form. The mock data will be stored in localStorage.

### API Integration

The application is designed to work with a RESTful API. The API services are located in the `src/services` directory and use Axios for HTTP requests.

In production, you would need to:

1. Update the API base URL in `src/services/api.js`
2. Implement proper authentication with JWT tokens
3. Connect to a real backend API

## Documentation

- [API Documentation](docs/API.md): API endpoints and request/response formats
- [Component Documentation](docs/Components.md): Component structure and props
- [Architecture Documentation](docs/Architecture.md): Application architecture and design decisions

## Future Enhancements

- Real-time notifications using WebSockets
- Media upload functionality
- Direct messaging
- Search functionality
- Trending topics
- User verification
- Content moderation

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Acknowledgements

- [React](https://reactjs.org/)
- [Vite](https://vitejs.dev/)
- [TailwindCSS](https://tailwindcss.com/)
- [Lucide Icons](https://lucide.dev/)
- [DiceBear Avatars](https://www.dicebear.com/)

