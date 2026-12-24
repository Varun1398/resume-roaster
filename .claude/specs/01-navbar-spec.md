

# Roastly — Navbar UI Specification

**Version:** 1.0  
**Status:** Finalized  
**Technology:** React, TypeScript, Material UI (MUI)

## 1. Objective

Build a visually appealing, responsive navigation bar for Roastly that follows the application's existing design system and supports both authenticated and unauthenticated users.

The navbar should provide:
- Brand navigation.
- Home navigation.
- Authentication access.
- User profile navigation.
- Logout functionality.

## 2. Design Requirements

- Modern, clean SaaS-style appearance.
- Follow the existing Roastly light and dark themes.
- Reuse existing MUI theme colors, typography, spacing and component styles.
- Consistent border radius and subtle transitions.
- Avoid unnecessary shadows, gradients and visual clutter.
- Responsive across desktop, tablet and mobile.
- Accessible keyboard navigation and focus states.

## 3. Navbar Layout

### Left Section
- Roastly icon.
- Roastly text branding.
- Clicking the branding navigates to the home page (`/`).

### Right Section
- Home navigation link.
- User avatar.
- Theme selector

## 4. Authentication States

### A. Unauthenticated User

**Avatar**
- Display a generic user/profile icon.
- Clicking the avatar opens an account popover.

**Popover content**
- Welcome message.
- Short supporting description.
- Login button.
- Sign up button.

**Interactions**
- Login opens the existing login component.
- Sign up opens the existing signup component.
- Users can switch between login and signup within the existing authentication modal.
- Successful authentication updates the navbar without requiring a page reload.

### B. Authenticated User

**Avatar**
- Display the first character of the authenticated user's name.
- Use a circular avatar.
- Follow the existing theme and color system.

**Popover content**

1. User identity section:
   - User avatar.
   - Full name.
   - Optional account label.

2. Profile action:
   - User icon.
   - Label: Profile.
   - Navigates to `/profile`. Design a Place holder page for it. 

3. Logout action:
   - Logout icon.
   - Label: Logout.
   - Uses the existing authentication logout flow.

**Interactions**
- Clicking the avatar opens the popover.
- Clicking Profile navigates to the personal profile page.
- Clicking Logout triggers the existing logout implementation.
- After successful logout, the navbar returns to the unauthenticated state.

## 5. Navigation Behaviour

| Element | Action |
|---|---|
| Roastly branding | Navigate to `/` |
| Home | Navigate to `/` |
| Guest avatar | Open authentication popover |
| Login | Open login modal |
| Sign up | Open signup modal |
| Authenticated avatar | Open profile popover |
| Profile | Navigate to `/profile` |
| Logout | Execute existing logout flow |

## 6. Technical Integration

### Frontend
- React + TypeScript.
- Material UI.
- React Router.

### Authentication
Reuse the existing:
- Login/signup modal.
- Zustand authentication store.
- User state.
- Logout functionality.
- Access-token and refresh-token handling.

Do not introduce a second authentication mechanism.

### User Information
Use the existing authenticated user object:

- `user.name`
- `user.email`

The avatar initial should be derived dynamically from `user.name`.

### Theme
- Use MUI `useTheme()` and existing theme tokens.
- Support light and dark modes.
- Do not hardcode theme-dependent colors.
- Preserve existing application styling conventions.

## 7. Responsive Requirements

- Keep branding visible on all screen sizes.
- Maintain accessible navigation controls.
- Ensure popovers remain within the viewport.
- Keep avatar interaction usable on touch devices.
- Avoid horizontal overflow.

## 8. Accessibility Requirements

- Provide accessible labels for icon-only buttons.
- Support keyboard navigation.
- Ensure visible focus indicators.
- Close popovers appropriately after selection or outside interaction.
- Maintain sufficient text and icon contrast in both themes.

## 9. Out of Scope

The following functionality belongs to the profile page, not the navbar:

- Latest resume roast score.
- Latest ATS score.
- Resume history.
- Resume download.
- Resume deletion.
- Credit balance and credit purchasing.
- Detailed roast and ATS analysis.

## 10. Acceptance Criteria

- [ ] Roastly branding and icon are displayed.
- [ ] Clicking branding navigates home.
- [ ] Home navigation works.
- [ ] Guest avatar opens the authentication popover.
- [ ] Login opens the existing login component.
- [ ] Signup opens the existing signup component.
- [ ] Authenticated avatar displays the user's initial.
- [ ] Authenticated avatar opens the profile popover.
- [ ] Profile action navigates to `/profile`.
- [ ] Profile Page shows Placeholder text for now.
- [ ] Logout uses the existing authentication flow.
- [ ] Navbar updates correctly after login and logout.
- [ ] Light and dark themes work correctly.
- [ ] Layout is responsive.
- [ ] Keyboard and accessibility interactions work.

## 11. Implementation Constraint

Implement the navbar incrementally within the existing Roastly application.

Do not rewrite existing authentication, Zustand state management, API interceptors or login/signup components.

Prioritize component reusability, maintainability and consistency with the existing codebase.

---

**Final design direction:** A polished, minimal and theme-aware Roastly navbar that integrates naturally with the existing application.