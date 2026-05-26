# Refactor Plan (blackboxai)

## Step 1: AppShell + App.tsx wiring
- [ ] Create `src/components/layout/AppShell.tsx`
- [ ] Move Navbar/BottomNavigation show-hide logic from `src/App.tsx` into AppShell
- [ ] Update `src/App.tsx` to use AppShell and remove mock auth (use AuthProvider state)
- [ ] Ensure `BrowserRouter`/`AuthProvider` wiring is correct

## Step 2: Routes/Protected layout consistency
- [ ] Verify `/planner` protected routing works as intended with AuthContext state
- [ ] Update `src/routes.tsx` if needed (remove unused props)

## Step 3: NavBar subcomponents
- [ ] Split NavBar into `NavbarDesktop` and `NavbarMobile`
- [ ] Keep `NavBar.tsx` as wrapper

## Step 4: ScreenLayout reusable wrapper
- [ ] Create `src/components/layout/ScreenLayout.tsx`
- [ ] Refactor shared headers (start with one or two pages)

## Step 5: Merge duplicated/placeholder pages
- [ ] Replace obvious placeholder pages with parameterized templates

## Step 6: Journey cleanup + build
- [ ] Remove remaining duplication / inconsistent navigation
- [ ] Run lint + build + quick manual navigation checks

