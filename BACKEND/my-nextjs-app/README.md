# My Next.js App

This project is a Next.js application that implements a forgot password feature. It follows the MVC (Model-View-Controller) architecture to separate concerns and maintain clean code.

## Project Structure

```
my-nextjs-app
├── src
│   ├── app
│   │   └── auth
│   │       └── forgot-password
│   │           └── page.tsx
│   ├── backend
│   │   └── auth
│   │       └── forgot-password
│   │           ├── controller.ts
│   │           ├── model.ts
│   │           └── service.ts
│   └── types
│       └── index.ts
├── package.json
├── tsconfig.json
└── README.md
```

## Features

- **Forgot Password Page**: A user-friendly interface for users to request a password reset.
- **Backend Logic**: Implements the necessary logic to handle password reset requests, including sending reset emails and updating passwords.
- **TypeScript Support**: The project is built with TypeScript for type safety and better development experience.

## Installation

1. Clone the repository:
   ```
   git clone <repository-url>
   ```
2. Navigate to the project directory:
   ```
   cd my-nextjs-app
   ```
3. Install the dependencies:
   ```
   npm install
   ```

## Usage

To run the application in development mode, use the following command:
```
npm run dev
```

Visit `http://localhost:3000` in your browser to view the application.

## API Endpoints

- **POST /api/auth/forgot-password**: Initiates the password reset process by sending a reset email to the user.

## Contributing

Contributions are welcome! Please open an issue or submit a pull request for any improvements or bug fixes.

## License

This project is licensed under the MIT License. See the LICENSE file for details.