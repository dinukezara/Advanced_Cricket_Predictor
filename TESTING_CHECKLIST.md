# 🧪 Testing Checklist

Use this checklist to verify all functionality is working correctly.

## Prerequisites Testing

- [ ] Node.js version is v14 or higher
- [ ] npm is installed and working
- [ ] Both backend and frontend dependencies install without errors

## Backend Testing

### Server Startup
- [ ] Backend starts successfully on port 5000
- [ ] Console shows "Connected to SQLite database"
- [ ] Console shows "Backend running on http://localhost:5000"

### Database
- [ ] cricket.db file is created automatically
- [ ] predictions table is created
- [ ] users table is created

### API Endpoints
- [ ] GET /health returns status OK
- [ ] POST /login accepts valid credentials
- [ ] POST /login rejects invalid credentials
- [ ] GET /fixtures requires authentication token
- [ ] GET /match/:id requires authentication token
- [ ] GET /predict/:matchId returns prediction data
- [ ] POST /predictions saves prediction to database
- [ ] GET /predictions returns user's saved predictions

## Frontend Testing

### Startup
- [ ] Frontend starts successfully on port 3000
- [ ] No console errors on startup
- [ ] Page loads without errors

### Login Page
- [ ] Login page displays correctly
- [ ] Username and password fields work
- [ ] Form validation works
- [ ] Can login with correct credentials (user/pass)
- [ ] Shows error for incorrect credentials
- [ ] Token is saved to localStorage after login

### Navigation
- [ ] Navigation bar displays correctly
- [ ] "Cricket Predictor" logo is visible
- [ ] "My Predictions" link works
- [ ] Navigation is sticky on scroll

### Home Page
- [ ] Fixtures load and display correctly
- [ ] Loading spinner shows while fetching
- [ ] Match cards display team names
- [ ] Match dates are formatted properly
- [ ] Match status badges show correctly
- [ ] "View Prediction" buttons work
- [ ] Logout button works and clears token
- [ ] Cards have hover effects

### Match Detail Page
- [ ] Match details load correctly
- [ ] Match information cards display (Status, Date, Venue, Type)
- [ ] Back to Home link works
- [ ] Prediction section loads
- [ ] Winner is displayed correctly
- [ ] Win probability shows with progress bar
- [ ] Confidence score shows with progress bar
- [ ] Predicted scores display for both teams
- [ ] Analysis factors display correctly
- [ ] Save prediction button works
- [ ] Success/error message shows after saving
- [ ] All animations work smoothly

### Prediction History Page
- [ ] Prediction history page loads
- [ ] Empty state shows when no predictions
- [ ] Saved predictions display correctly
- [ ] Each prediction card shows:
  - [ ] Match ID
  - [ ] Save date/time
  - [ ] Predicted winner
  - [ ] Win probability
  - [ ] Confidence score
  - [ ] Predicted scores
- [ ] "View Match Details" links work
- [ ] Back to Home button works
- [ ] Cards have hover effects

### Responsive Design
- [ ] Works on desktop (1920x1080)
- [ ] Works on laptop (1366x768)
- [ ] Works on tablet (768x1024)
- [ ] Works on mobile (375x667)
- [ ] Navigation adapts to screen size
- [ ] Cards stack properly on mobile
- [ ] Text is readable on all screen sizes

### Authentication
- [ ] Token is sent with all API requests
- [ ] Expired/invalid tokens redirect to login
- [ ] User stays logged in on page refresh
- [ ] Logout clears all user data

### Error Handling
- [ ] Network errors show user-friendly messages
- [ ] API failures fallback to mock data gracefully
- [ ] Missing data doesn't break the UI
- [ ] Loading states show appropriately
- [ ] Error messages are clear and helpful

### Performance
- [ ] Pages load within 2 seconds
- [ ] No memory leaks on navigation
- [ ] Smooth animations without lag
- [ ] API calls are optimized (not duplicate calls)

### Cross-Browser Testing
- [ ] Works in Chrome (latest)
- [ ] Works in Firefox (latest)
- [ ] Works in Safari (latest)
- [ ] Works in Edge (latest)

## Integration Testing

- [ ] Login → View Fixtures → View Match → Save Prediction → View History (full flow)
- [ ] Multiple predictions can be saved
- [ ] Predictions persist after page refresh
- [ ] Logout → Login works correctly
- [ ] API token refreshes work correctly

## Edge Cases

- [ ] What happens when API is down? (Should use mock data)
- [ ] What happens with no internet? (Shows error message)
- [ ] What if database fails? (Shows error message)
- [ ] Can handle special characters in team names
- [ ] Can handle very long team names
- [ ] Can handle dates in different timezones

## Security Testing

- [ ] Passwords are not visible in console
- [ ] API token is not exposed in client
- [ ] Protected routes require authentication
- [ ] SQL injection is prevented (using parameterized queries)
- [ ] XSS attacks are prevented

## Final Verification

- [ ] All console errors resolved
- [ ] All console warnings resolved
- [ ] Code follows best practices
- [ ] Comments are clear and helpful
- [ ] README is accurate and complete
- [ ] Quick start guide works as written

---

## Test Results

### Date: ___________
### Tester: ___________
### Status: ⬜ Pass | ⬜ Fail
### Notes:


