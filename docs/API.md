# SocialConnect API Documentation

This document outlines the API endpoints for the SocialConnect social media application.

## Base URL

```
https://api.socialconnect.com/v1
```

## Authentication

All API requests (except for login and register) require authentication using a JWT token.

Include the token in the Authorization header:

```
Authorization: Bearer <token>
```

## Error Handling

All endpoints return appropriate HTTP status codes:

- `200 OK`: Request successful
- `201 Created`: Resource created successfully
- `400 Bad Request`: Invalid request parameters
- `401 Unauthorized`: Authentication required or failed
- `403 Forbidden`: Insufficient permissions
- `404 Not Found`: Resource not found
- `500 Internal Server Error`: Server error

Error responses include a JSON object with an error message:

```json
{
  "error": "Error message"
}
```

## Endpoints

### Authentication

#### Register a new user

```
POST /auth/register
```

**Request Body:**

```json
{
  "name": "John Doe",
  "username": "johndoe",
  "email": "john@example.com",
  "password": "password123"
}
```

**Response:**

```json
{
  "user": {
    "id": "123",
    "name": "John Doe",
    "username": "johndoe",
    "email": "john@example.com",
    "avatar": "https://example.com/avatar.jpg",
    "bio": "",
    "followers": [],
    "following": []
  },
  "token": "jwt-token"
}
```

#### Login

```
POST /auth/login
```

**Request Body:**

```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response:**

```json
{
  "user": {
    "id": "123",
    "name": "John Doe",
    "username": "johndoe",
    "email": "john@example.com",
    "avatar": "https://example.com/avatar.jpg",
    "bio": "Software developer",
    "followers": [],
    "following": []
  },
  "token": "jwt-token"
}
```

#### Logout

```
POST /auth/logout
```

**Response:**

```json
{
  "message": "Logged out successfully"
}
```

#### Get current user

```
GET /auth/me
```

**Response:**

```json
{
  "user": {
    "id": "123",
    "name": "John Doe",
    "username": "johndoe",
    "email": "john@example.com",
    "avatar": "https://example.com/avatar.jpg",
    "bio": "Software developer",
    "followers": [],
    "following": []
  }
}
```

#### Update profile

```
PUT /auth/profile
```

**Request Body:**

```json
{
  "name": "John Doe",
  "username": "johndoe",
  "bio": "Software developer and tech enthusiast",
  "avatar": "https://example.com/new-avatar.jpg"
}
```

**Response:**

```json
{
  "user": {
    "id": "123",
    "name": "John Doe",
    "username": "johndoe",
    "email": "john@example.com",
    "avatar": "https://example.com/new-avatar.jpg",
    "bio": "Software developer and tech enthusiast",
    "followers": [],
    "following": []
  }
}
```

### Posts

#### Get feed posts

```
GET /posts/feed
```

**Query Parameters:**

- `page`: Page number (default: 1)
- `limit`: Number of posts per page (default: 10)

**Response:**

```json
{
  "posts": [
    {
      "id": "456",
      "content": "Hello world!",
      "mediaUrl": null,
      "userId": "123",
      "author": {
        "id": "123",
        "username": "johndoe",
        "name": "John Doe",
        "avatar": "https://example.com/avatar.jpg"
      },
      "createdAt": "2023-01-01T00:00:00.000Z",
      "likes": [],
      "comments": []
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 1,
    "pages": 1
  }
}
```

#### Get user posts

```
GET /posts/user/:userId
```

**Query Parameters:**

- `page`: Page number (default: 1)
- `limit`: Number of posts per page (default: 10)

**Response:**

```json
{
  "posts": [
    {
      "id": "456",
      "content": "Hello world!",
      "mediaUrl": null,
      "userId": "123",
      "author": {
        "id": "123",
        "username": "johndoe",
        "name": "John Doe",
        "avatar": "https://example.com/avatar.jpg"
      },
      "createdAt": "2023-01-01T00:00:00.000Z",
      "likes": [],
      "comments": []
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 1,
    "pages": 1
  }
}
```

#### Get post by ID

```
GET /posts/:postId
```

**Response:**

```json
{
  "post": {
    "id": "456",
    "content": "Hello world!",
    "mediaUrl": null,
    "userId": "123",
    "author": {
      "id": "123",
      "username": "johndoe",
      "name": "John Doe",
      "avatar": "https://example.com/avatar.jpg"
    },
    "createdAt": "2023-01-01T00:00:00.000Z",
    "likes": [],
    "comments": []
  }
}
```

#### Create post

```
POST /posts
```

**Request Body:**

```json
{
  "content": "Hello world!",
  "mediaUrl": "https://example.com/image.jpg"
}
```

**Response:**

```json
{
  "post": {
    "id": "456",
    "content": "Hello world!",
    "mediaUrl": "https://example.com/image.jpg",
    "userId": "123",
    "author": {
      "id": "123",
      "username": "johndoe",
      "name": "John Doe",
      "avatar": "https://example.com/avatar.jpg"
    },
    "createdAt": "2023-01-01T00:00:00.000Z",
    "likes": [],
    "comments": []
  }
}
```

#### Update post

```
PUT /posts/:postId
```

**Request Body:**

```json
{
  "content": "Updated content",
  "mediaUrl": "https://example.com/new-image.jpg"
}
```

**Response:**

```json
{
  "post": {
    "id": "456",
    "content": "Updated content",
    "mediaUrl": "https://example.com/new-image.jpg",
    "userId": "123",
    "author": {
      "id": "123",
      "username": "johndoe",
      "name": "John Doe",
      "avatar": "https://example.com/avatar.jpg"
    },
    "createdAt": "2023-01-01T00:00:00.000Z",
    "updatedAt": "2023-01-02T00:00:00.000Z",
    "likes": [],
    "comments": []
  }
}
```

#### Delete post

```
DELETE /posts/:postId
```

**Response:**

```json
{
  "message": "Post deleted successfully"
}
```

#### Like post

```
POST /posts/:postId/like
```

**Response:**

```json
{
  "post": {
    "id": "456",
    "likes": ["123"]
  }
}
```

#### Unlike post

```
DELETE /posts/:postId/like
```

**Response:**

```json
{
  "post": {
    "id": "456",
    "likes": []
  }
}
```

#### Add comment

```
POST /posts/:postId/comments
```

**Request Body:**

```json
{
  "text": "Great post!"
}
```

**Response:**

```json
{
  "comment": {
    "id": "789",
    "text": "Great post!",
    "userId": "123",
    "author": {
      "id": "123",
      "username": "johndoe",
      "name": "John Doe",
      "avatar": "https://example.com/avatar.jpg"
    },
    "createdAt": "2023-01-01T00:00:00.000Z"
  }
}
```

#### Delete comment

```
DELETE /posts/:postId/comments/:commentId
```

**Response:**

```json
{
  "message": "Comment deleted successfully"
}
```

### Users

#### Get user by username

```
GET /users/username/:username
```

**Response:**

```json
{
  "user": {
    "id": "123",
    "name": "John Doe",
    "username": "johndoe",
    "avatar": "https://example.com/avatar.jpg",
    "bio": "Software developer",
    "followers": [],
    "following": []
  }
}
```

#### Get user by ID

```
GET /users/:userId
```

**Response:**

```json
{
  "user": {
    "id": "123",
    "name": "John Doe",
    "username": "johndoe",
    "avatar": "https://example.com/avatar.jpg",
    "bio": "Software developer",
    "followers": [],
    "following": []
  }
}
```

#### Get suggested users

```
GET /users/suggested
```

**Query Parameters:**

- `limit`: Number of users to return (default: 5)

**Response:**

```json
{
  "users": [
    {
      "id": "456",
      "name": "Jane Doe",
      "username": "janedoe",
      "avatar": "https://example.com/jane-avatar.jpg",
      "bio": "Designer",
      "followers": [],
      "following": []
    }
  ]
}
```

#### Follow user

```
POST /users/:userId/follow
```

**Response:**

```json
{
  "message": "User followed successfully"
}
```

#### Unfollow user

```
DELETE /users/:userId/follow
```

**Response:**

```json
{
  "message": "User unfollowed successfully"
}
```

#### Get user followers

```
GET /users/:userId/followers
```

**Query Parameters:**

- `page`: Page number (default: 1)
- `limit`: Number of followers per page (default: 10)

**Response:**

```json
{
  "followers": [
    {
      "id": "456",
      "name": "Jane Doe",
      "username": "janedoe",
      "avatar": "https://example.com/jane-avatar.jpg"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 1,
    "pages": 1
  }
}
```

#### Get user following

```
GET /users/:userId/following
```

**Query Parameters:**

- `page`: Page number (default: 1)
- `limit`: Number of following per page (default: 10)

**Response:**

```json
{
  "following": [
    {
      "id": "456",
      "name": "Jane Doe",
      "username": "janedoe",
      "avatar": "https://example.com/jane-avatar.jpg"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 1,
    "pages": 1
  }
}
```

#### Search users

```
GET /users/search
```

**Query Parameters:**

- `q`: Search query
- `page`: Page number (default: 1)
- `limit`: Number of users per page (default: 10)

**Response:**

```json
{
  "users": [
    {
      "id": "123",
      "name": "John Doe",
      "username": "johndoe",
      "avatar": "https://example.com/avatar.jpg"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 1,
    "pages": 1
  }
}
```

