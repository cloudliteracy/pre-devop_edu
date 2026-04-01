# Referrals & Affiliates - Admin Dashboard Integration

## Overview

Added **💰 Referrals & Affiliates** tab to the Admin Dashboard, allowing admins to manage the referral program, approve affiliate applications, and process payouts.

## Features Implemented

### 1. Admin Dashboard Tab

**Location**: Admin Dashboard → 💰 Referrals & Affiliates

**Access**: Available to all admins and super admins

**Two Sub-Tabs:**
- **Overview** - Program statistics and details
- **Affiliates** - Manage affiliate applications and payouts

### 2. Overview Tab

**Statistics Cards:**
- 👥 **Active Affiliates** - Count of approved affiliates
- ⏳ **Pending Applications** - Count of pending affiliate requests
- 💵 **Total Commissions** - Sum of all affiliate earnings
- 💰 **Pending Payouts** - Sum of unpaid affiliate earnings

**Program Details:**
- Regular Referrer Reward: 20% Discount Coupon
- Affiliate Commission: 25% of Sale
- Minimum Payout: $50.00
- Referred User Discount: 10% Off First Purchase

### 3. Affiliates Tab

**Affiliate Card Information:**
- Name and email
- Application date
- Approval status (APPROVED/PENDING)
- Commission rate (25%)
- Total earnings
- Pending earnings
- Paid out amount
- Payment method
- Application message

**Admin Actions:**

**For Pending Affiliates:**
- ✓ **Approve** - Approve affiliate application
- ✗ **Reject** - Reject affiliate application

**For Approved Affiliates:**
- 💵 **Process Payout** - Pay affiliate (if pending ≥ $50)
- Shows minimum payout note if below threshold

## How to Use

### Step 1: Access Referrals Tab
1. Login as admin
2. Go to Admin Dashboard
3. Click "💰 Referrals & Affiliates" tab

### Step 2: View Overview
1. Click "Overview" sub-tab
2. View program statistics
3. Monitor total commissions and pending payouts

### Step 3: Manage Affiliates
1. Click "Affiliates" sub-tab
2. View all affiliate applications
3. Review pending applications

### Step 4: Approve/Reject Affiliates
1. Find pending affiliate
2. Click "✓ Approve" to approve
3. Or click "✗ Reject" to reject
4. Success message displayed
5. Affiliate status updated

### Step 5: Process Payouts
1. Find approved affiliate with pending ≥ $50
2. Click "💵 Process Payout"
3. Enter payout amount in prompt
4. Confirm payout
5. Pending earnings reduced
6. Paid earnings increased

## UI Design

### Overview Tab Layout
```
┌─────────────────────────────────────────────────┐
│ 💰 Referrals & Affiliates Management           │
├─────────────────────────────────────────────────┤
│ [Overview] [Affiliates (5)]                     │
├─────────────────────────────────────────────────┤
│ ┌──────┐ ┌──────┐ ┌──────┐ ┌──────┐           │
│ │  👥  │ │  ⏳  │ │  💵  │ │  💰  │           │
│ │  12  │ │   3  │ │$1,250│ │ $350 │           │
│ │Active│ │Pend. │ │Total │ │Pend. │           │
│ └──────┘ └──────┘ └──────┘ └──────┘           │
│                                                  │
│ Referral Program Details                        │
│ ┌────────────────────────────────────────────┐ │
│ │ Regular Referrer: 20% Discount Coupon     │ │
│ │ Affiliate Commission: 25% of Sale         │ │
│ │ Minimum Payout: $50.00                    │ │
│ │ Referred User: 10% Off First Purchase    │ │
│ └────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────┘
```

### Affiliates Tab Layout
```
┌─────────────────────────────────────────────────┐
│ [Overview] [Affiliates (5)]                     │
├─────────────────────────────────────────────────┤
│ ┌──────────────────┐ ┌──────────────────┐     │
│ │ John Doe         │ │ Jane Smith       │     │
│ │ john@example.com │ │ jane@example.com │     │
│ │ [PENDING]        │ │ [APPROVED]       │     │
│ │                  │ │                  │     │
│ │ Applied: 1/15/25 │ │ Applied: 1/10/25 │     │
│ │ Rate: 25%        │ │ Rate: 25%        │     │
│ │ Total: $0.00     │ │ Total: $125.00   │     │
│ │ Pending: $0.00   │ │ Pending: $75.00  │     │
│ │ Paid: $0.00      │ │ Paid: $50.00     │     │
│ │                  │ │                  │     │
│ │ [✓ Approve]      │ │ [💵 Process      │     │
│ │ [✗ Reject]       │ │     Payout]      │     │
│ └──────────────────┘ └──────────────────┘     │
└─────────────────────────────────────────────────┘
```

## API Endpoints Used

### Get All Affiliates
**GET** `/api/referrals/admin/affiliates`
- Returns all affiliate applications
- Includes user details and earnings

### Get Referral Stats
**GET** `/api/referrals/stats`
- Returns referral statistics
- Used for overview calculations

### Approve/Reject Affiliate
**PUT** `/api/referrals/admin/affiliates/:id/approve`
- Body: `{ approved: true/false }`
- Updates affiliate approval status

### Process Payout
**POST** `/api/referrals/admin/affiliates/:id/payout`
- Body: `{ amount: 50.00 }`
- Processes affiliate payout
- Updates pending/paid earnings

## Business Logic

### Affiliate Approval Flow
1. User applies for affiliate program
2. Application appears in "Pending" section
3. Admin reviews application
4. Admin approves or rejects
5. If approved:
   - User becomes affiliate
   - Starts earning 25% commission
   - Can request payouts when ≥ $50

### Payout Processing Flow
1. Affiliate earns commissions (pending)
2. When pending ≥ $50, payout button appears
3. Admin clicks "Process Payout"
4. Admin enters amount (≤ pending)
5. System:
   - Deducts from pending earnings
   - Adds to paid earnings
   - Marks referrals as paid out
6. Admin processes actual payment externally

### Commission Calculation
- **Sale Amount**: $49.00
- **Commission Rate**: 25%
- **Affiliate Earns**: $12.25
- **Added to**: Pending Earnings
- **Paid When**: Pending ≥ $50.00

## Testing Guide

### Test Case 1: View Overview
1. Go to Admin Dashboard
2. Click "💰 Referrals & Affiliates"
3. Click "Overview" tab
4. **Expected**: See stats cards and program details

### Test Case 2: Approve Affiliate
1. Click "Affiliates" tab
2. Find pending affiliate
3. Click "✓ Approve"
4. **Expected**: Success message, status changes to APPROVED

### Test Case 3: Reject Affiliate
1. Find pending affiliate
2. Click "✗ Reject"
3. **Expected**: Success message, affiliate removed or marked rejected

### Test Case 4: Process Payout
1. Find approved affiliate with pending ≥ $50
2. Click "💵 Process Payout"
3. Enter amount (e.g., 50)
4. **Expected**: Success message, pending reduced, paid increased

### Test Case 5: Payout Below Minimum
1. Find affiliate with pending < $50
2. **Expected**: No payout button, shows minimum payout note

## Security Considerations

### Authorization
- ✅ Only admins and super admins can access
- ✅ JWT token required for all API calls
- ✅ Backend validates admin role

### Payout Safety
- ✅ Amount validation (must be ≤ pending)
- ✅ Confirmation prompt before processing
- ✅ Atomic database operations
- ✅ Audit trail in referral records

### Data Protection
- ✅ Sensitive payment details not exposed
- ✅ Only necessary information displayed
- ✅ No direct access to user passwords

## Future Enhancements

### Phase 2
- [ ] Bulk approve/reject affiliates
- [ ] Export affiliate data to CSV
- [ ] Email notifications for approvals
- [ ] Automated payout scheduling
- [ ] Affiliate performance charts

### Phase 3
- [ ] Custom commission rates per affiliate
- [ ] Tiered commission structure
- [ ] Affiliate leaderboard
- [ ] Referral link analytics
- [ ] Integration with payment gateways

## Files Modified

1. **frontend/src/components/ReferralManagement.js** (NEW)
   - Created referral management component
   - Overview and Affiliates tabs
   - Approve/reject/payout functionality

2. **frontend/src/pages/AdminDashboard.js**
   - Added import for ReferralManagement
   - Added "💰 Referrals & Affiliates" tab
   - Added tab content rendering

## Summary

✅ **Feature Complete**: Referrals & Affiliates tab added to Admin Dashboard
✅ **Full Management**: Approve affiliates, process payouts, view statistics
✅ **User-Friendly**: Clear UI with stats cards and action buttons
✅ **Secure**: Admin-only access with proper authorization
✅ **Functional**: All CRUD operations working correctly

Admins can now fully manage the referral and affiliate program from the dashboard! 💰
