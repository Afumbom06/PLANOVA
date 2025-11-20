# 👨‍💼 Admin Dashboard - Complete User Guide

## 📋 Table of Contents
1. [Overview](#overview)
2. [Accessing Admin Dashboard](#accessing-admin-dashboard)
3. [Dashboard Statistics](#dashboard-statistics)
4. [User Management](#user-management)
5. [Role Distribution](#role-distribution)
6. [Demo Accounts](#demo-accounts)
7. [Best Practices](#best-practices)

---

## Overview

The Admin Dashboard is the central hub for system administrators to manage users, monitor activity, and oversee the PLANOVA application.

**Who Can Access:**
- Users with `admin` role only

**Key Features:**
- View system statistics
- Manage all users
- Assign and change roles
- Add new users
- Edit existing users
- Delete users
- Monitor role distribution

---

## Accessing Admin Dashboard

### For Admins
1. Log in with admin credentials
2. Click "Admin" in the navigation sidebar
3. Dashboard loads automatically

### Demo Admin Account
```
Email: admin@planova.com
Password: admin123
```

### Navigation
```
Sidebar → 👨‍💼 Admin
Mobile → Settings → Admin option (if admin)
```

---

## Dashboard Statistics

### Overview Cards

#### 📊 Total Users
- Count of all registered users
- Includes all roles
- Updated in real-time

#### 💼 Total Teams
- Count of created teams
- Includes all team types
- Shows team management status

#### 📋 Total Tasks
- All tasks across the system
- Includes personal and team tasks
- Shows overall activity

#### ⚡ Active Tasks
- Tasks not marked as done
- Includes todo and in-progress
- Indicates current workload

---

## User Management

### User Table Columns

| Column | Description |
|--------|-------------|
| **Name** | User's full name |
| **Email** | User's email address |
| **Role** | Current assigned role (editable) |
| **Team** | Team membership (if any) |
| **Actions** | Edit and Delete buttons |

### Search Users
```
┌─────────────────────────────────┐
│ 🔍 Search users...              │
└─────────────────────────────────┘
```
- Search by name or email
- Real-time filtering
- Case-insensitive

---

## Adding a New User

### Step-by-Step

1. **Click "Add User" Button**
   ```
   ┌──────────────────┐
   │ ➕ Add User      │
   └──────────────────┘
   ```

2. **Fill in the Form**
   - **Name**: User's full name (required)
   - **Email**: Valid email address (required)
   - **Role**: Select from dropdown

3. **Select Role**
   ```
   ┌─────────────────────────────┐
   │ Role: ▼                     │
   ├─────────────────────────────┤
   │ User                        │
   │ Team Member                 │
   │ Team Lead                   │
   │ Admin                       │
   │ Viewer                      │
   └─────────────────────────────┘
   ```

4. **Review Role Description**
   - Shows below role dropdown
   - Explains permissions
   - Helps make informed choice

5. **Click "Add User"**
   - User is created
   - Added to user list
   - Success notification appears

### Role Descriptions

**User**
```
Personal task management
```
- Create and manage own tasks
- No team access
- Basic features only

**Team Member**
```
Access team boards and shared tasks
```
- Join teams
- View team tasks
- Collaborate on shared work
- Cannot create teams

**Team Lead**
```
Create and manage teams, assign tasks
```
- Create and manage teams
- Assign tasks to members
- View team analytics
- Full team board access

**Admin**
```
Full system access with user management
```
- Manage all users
- Access admin dashboard
- Change user roles
- Delete users
- System-wide oversight

**Viewer**
```
Read-only access to tasks and boards
```
- View tasks and boards
- Cannot create or edit
- No delete permissions
- Monitoring purposes only

---

## Editing an Existing User

### Step-by-Step

1. **Find the User**
   - Use search if needed
   - Locate in user table

2. **Click Edit Icon (✏️)**
   ```
   Actions Column:
   [✏️] [🗑️]
   ```

3. **Form Pre-fills**
   - Current name loaded
   - Current email loaded
   - Current role selected

4. **Make Changes**
   - Modify name
   - Update email
   - Change role

5. **Click "Save Changes"**
   - User is updated
   - Changes reflect immediately
   - Success notification

### Quick Role Change

**Alternative Method:**
- Click role dropdown in table
- Select new role directly
- Auto-saves on selection
- No modal needed

```
Role Column:
┌──────────────┐
│ Team Lead ▼  │
└──────────────┘
```

---

## Deleting a User

### Step-by-Step

1. **Click Delete Icon (🗑️)**
2. **Confirm Deletion**
   ```
   ┌───────────────────────────────────┐
   │ Are you sure you want to delete   │
   │ this user?                        │
   │                                   │
   │  [Cancel]  [OK]                   │
   └───────────────────────────────────┘
   ```
3. **User Removed**
   - Deleted from system
   - Removed from teams
   - Success notification

### Restrictions

❌ **Cannot Delete:**
- Your own account
- Button is disabled

⚠️ **Warning:**
- Deletion is permanent
- Cannot be undone
- User's tasks may be affected

---

## Role Distribution

### Visual Overview

Shows breakdown of users by role:

```
┌─────────────────────────────────────┐
│ Role Distribution                   │
├─────────────────────────────────────┤
│                                     │
│ 🛡️ Admin           [2]              │
│ 🛡️ Team Lead       [3]              │
│ 🛡️ Team Member     [5]              │
│ 🛡️ User            [8]              │
│ 🛡️ Viewer          [1]              │
│                                     │
└─────────────────────────────────────┘
```

### Color-Coded Badges

- **Admin**: Purple
- **Team Lead**: Blue
- **Team Member**: Green
- **User**: Gray
- **Viewer**: Orange

### Use Cases
- Monitor role balance
- Identify admin coverage
- Track team structure
- Audit permissions

---

## Demo Accounts

### Pre-configured Users

All demo accounts use password: `[role]123`

#### 1. Admin
```
Email: admin@planova.com
Password: admin123
Access: Full system control
```

#### 2. Team Lead
```
Email: lead@planova.com
Password: lead123
Access: Team management
```

#### 3. Team Member
```
Email: member@planova.com
Password: member123
Access: Team participation
```

#### 4. User
```
Email: user@planova.com
Password: user123
Access: Personal tasks
```

#### 5. Viewer
```
Email: viewer@planova.com
Password: viewer123
Access: Read-only
```

### Testing Roles
- Log out
- Log in with different account
- Explore role permissions
- Test feature access

---

## Best Practices

### 🎯 User Management

**DO:**
- ✅ Assign appropriate roles
- ✅ Use descriptive names
- ✅ Keep email addresses accurate
- ✅ Review role distribution regularly
- ✅ Remove inactive users
- ✅ Document role changes

**DON'T:**
- ❌ Give everyone admin access
- ❌ Delete users without warning
- ❌ Use fake email addresses
- ❌ Forget to assign roles
- ❌ Leave test accounts active

### 🔒 Security

**Admin Access:**
- Limit admin role to trusted users
- Regular audit of admin accounts
- Monitor admin activity

**Password Policy:**
- Demo accounts are for testing only
- Production: use strong passwords
- Regular password updates

**Role Assignment:**
- Principle of least privilege
- Grant minimum necessary access
- Review permissions periodically

### 📊 Monitoring

**Regular Checks:**
- Weekly user count review
- Monthly role distribution audit
- Quarterly inactive user cleanup
- Annual permission review

**Key Metrics:**
- User growth rate
- Role distribution balance
- Team membership coverage
- Admin-to-user ratio

### 🎨 Organization

**Naming Conventions:**
- Use real names
- Consistent format (First Last)
- Professional email addresses
- Clear role assignments

**Team Structure:**
- Balanced team sizes
- Clear team leadership
- Proper role hierarchy
- Regular team reviews

---

## Troubleshooting

### Common Issues

#### Can't Edit User
**Symptom:** Edit button doesn't work
**Solution:** 
- Ensure you're logged in as admin
- Check browser console for errors
- Clear cache and reload

#### Can't Delete User
**Symptom:** Delete button disabled
**Solution:**
- You cannot delete your own account
- Try logging in with different admin
- Or edit user to remove permissions

#### Role Change Not Saving
**Symptom:** Role reverts after change
**Solution:**
- Check browser localStorage
- Ensure JavaScript is enabled
- Try hard refresh (Ctrl+Shift+R)

#### User Not Appearing
**Symptom:** New user doesn't show
**Solution:**
- Refresh the page
- Check search filter
- Verify localStorage data

---

## Keyboard Shortcuts

| Shortcut | Action |
|----------|--------|
| `Ctrl/Cmd + K` | Focus search |
| `Escape` | Close modal |
| `Enter` | Save in modal |
| `Tab` | Navigate form fields |

---

## Data Persistence

### localStorage Keys

```javascript
'users'          // Array of all users
'teams'          // Array of all teams
'userName'       // Current user's name
'userEmail'      // Current user's email
'userRole'       // Current user's role
```

### Backup & Export

**Manual Backup:**
1. Open browser DevTools (F12)
2. Go to Application tab
3. Click localStorage
4. Copy data
5. Save to file

**Import Data:**
1. Open DevTools
2. Console tab
3. Paste and execute:
   ```javascript
   localStorage.setItem('users', '[your data]');
   ```
4. Refresh page

---

## Advanced Features

### Bulk Operations
*Coming Soon*
- Bulk role changes
- Bulk user import
- CSV export

### User Analytics
*Coming Soon*
- Task completion rates
- Activity heatmaps
- Performance metrics

### Audit Logs
*Coming Soon*
- User action history
- Role change tracking
- Login monitoring

---

## API Reference (Future)

### User Object Structure
```typescript
interface User {
  id: string;           // Unique identifier
  name: string;         // Full name
  email: string;        // Email address
  role: UserRole;       // One of 5 roles
}

type UserRole = 
  | 'user' 
  | 'team_member' 
  | 'team_lead' 
  | 'admin' 
  | 'viewer';
```

---

## Support

### Getting Help

**Documentation:**
- `/ADMIN_DASHBOARD_FIX.md` - Technical details
- `/ADMIN_DASHBOARD_GUIDE.md` - This guide
- `/PLANOVA_BRANDING.md` - Design system

**Demo & Testing:**
- Use demo accounts for testing
- Test role permissions
- Explore features safely

---

## Summary

The Admin Dashboard provides comprehensive user management capabilities:

✅ **Add Users** - Create new accounts with roles
✅ **Edit Users** - Update names, emails, roles  
✅ **Delete Users** - Remove accounts (with restrictions)
✅ **Role Management** - Assign and change permissions
✅ **Search & Filter** - Find users quickly
✅ **Statistics** - Monitor system health
✅ **Role Distribution** - Track permission balance

**All changes persist automatically to localStorage for seamless experience!**

---

**Last Updated:** December 2024  
**Version:** 1.0  
**Component:** Admin Dashboard  
**Status:** ✅ Fully Functional

**© 2025 PLANOVA. All rights reserved.**
