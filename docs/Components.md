# SocialConnect Component Documentation

This document outlines the component structure for the SocialConnect social media application.

## Component Structure

The application is organized into the following component categories:

1. **Auth Components**: Handle user authentication and profile management
2. **Post Components**: Handle post creation, display, and interaction
3. **Profile Components**: Handle user profile display and management
4. **Feed Components**: Handle feed display and filtering
5. **Social Components**: Handle social interactions like comments and likes
6. **Navigation Components**: Handle application navigation
7. **UI Components**: Reusable UI elements

## Auth Components

### Login

Handles user login functionality.

**Props:**
- `onToggleForm`: Function to switch to the registration form

**State:**
- `formData`: Object containing email and password
- `error`: Error message if login fails
- `isLoading`: Boolean indicating if login is in progress

### Register

Handles user registration functionality.

**Props:**
- `onToggleForm`: Function to switch to the login form

**State:**
- `formData`: Object containing name, username, email, password, and confirmPassword
- `error`: Error message if registration fails
- `isLoading`: Boolean indicating if registration is in progress

### ProfileEditor

Handles user profile editing.

**Props:**
- `onClose`: Function to close the editor

**State:**
- `formData`: Object containing name, username, bio, and avatar
- `error`: Error message if update fails
- `success`: Success message if update succeeds
- `isLoading`: Boolean indicating if update is in progress

## Post Components

### CreatePost

Handles post creation.

**Props:**
- `onPostCreated`: Function called when a post is created

**State:**
- `content`: Post content text
- `mediaUrl`: URL of attached media
- `showMediaUpload`: Boolean to show/hide media upload component
- `isLoading`: Boolean indicating if post creation is in progress
- `error`: Error message if post creation fails

### PostCard

Displays a post in the feed.

**Props:**
- `post`: Post object containing all post data

**State:**
- `showComments`: Boolean to show/hide comments
- `showOptions`: Boolean to show/hide post options

### PostDetail

Displays a detailed view of a post.

**Props:**
- `postId`: ID of the post to display
- `onBack`: Function to navigate back

**State:**
- `post`: Post object containing all post data
- `isLoading`: Boolean indicating if post is loading
- `showOptions`: Boolean to show/hide post options

### MediaUpload

Handles media upload for posts.

**Props:**
- `onComplete`: Function called with the URL when upload is complete
- `onCancel`: Function to cancel upload

**State:**
- `mediaUrl`: URL of the media
- `isLoading`: Boolean indicating if upload is in progress
- `error`: Error message if upload fails
- `preview`: URL for preview display

## Profile Components

### ProfilePage

Displays a user's profile.

**Props:**
- `username`: Username of the profile to display

**State:**
- `user`: User object containing profile data
- `posts`: Array of user's posts
- `isLoading`: Boolean indicating if profile is loading
- `activeTab`: Current active tab (posts, media, likes)

### ProfileHeader

Displays the header section of a profile.

**Props:**
- `user`: User object containing profile data

**State:**
- `showEditor`: Boolean to show/hide profile editor

### ProfileStats

Displays user statistics (posts, followers, following).

**Props:**
- `user`: User object containing profile data

**State:**
- `activeModal`: Current active modal (followers, following)

### FollowButton

Button to follow/unfollow a user.

**Props:**
- `userId`: ID of the user to follow/unfollow

**State:**
- `isFollowing`: Boolean indicating if the current user is following the target user
- `isLoading`: Boolean indicating if follow/unfollow action is in progress

## Feed Components

### MainFeed

Displays the main feed of posts.

**Props:** None

**State:**
- `posts`: Array of posts to display
- `activeFilter`: Current active filter (latest, popular, media)
- `isLoading`: Boolean indicating if feed is loading

### FeedFilters

Displays filter options for the feed.

**Props:**
- `activeFilter`: Current active filter
- `onFilterChange`: Function to change the active filter

### TrendingSection

Displays trending topics.

**Props:** None

### SuggestedUsers

Displays suggested users to follow.

**Props:** None

## Social Components

### LikeButton

Button to like/unlike a post.

**Props:**
- `postId`: ID of the post
- `likes`: Array of user IDs who liked the post
- `size`: Button size (sm, md, lg)

### CommentSection

Displays comments for a post.

**Props:**
- `postId`: ID of the post
- `comments`: Array of comments

### CommentForm

Form to add a comment to a post.

**Props:**
- `postId`: ID of the post

**State:**
- `comment`: Comment text
- `isSubmitting`: Boolean indicating if comment is being submitted

### ShareOptions

Options for sharing a post.

**Props:**
- `postId`: ID of the post to share
- `onClose`: Function to close the share options

**State:**
- `copied`: Boolean indicating if link has been copied

## Navigation Components

### Navbar

Mobile navigation bar.

**Props:**
- `onToggleSidebar`: Function to toggle the sidebar

### Sidebar

Sidebar navigation for desktop.

**Props:**
- `isOpen`: Boolean indicating if sidebar is open
- `onClose`: Function to close the sidebar

## UI Components

### Button

Reusable button component.

**Props:**
- `variant`: Button variant (primary, secondary, outline, danger)
- `size`: Button size (sm, md, lg)
- `fullWidth`: Boolean to make button full width
- `disabled`: Boolean to disable button
- `onClick`: Click handler function
- `children`: Button content
- `className`: Additional CSS classes

### Card

Reusable card component with glass effect.

**Props:**
- `children`: Card content
- `className`: Additional CSS classes
- `noPadding`: Boolean to remove padding

### Modal

Reusable modal component.

**Props:**
- `isOpen`: Boolean indicating if modal is open
- `onClose`: Function to close the modal
- `title`: Modal title
- `children`: Modal content
- `size`: Modal size (sm, md, lg, xl, 2xl, full)

