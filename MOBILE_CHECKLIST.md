# Mobile Testing Checklist ✅

## Device Testing Matrix

### Phones
- [ ] iPhone SE (375x667) - Small screen
- [ ] iPhone 12/13/14 (390x844) - Standard
- [ ] iPhone 14 Pro Max (430x932) - Large
- [ ] Samsung Galaxy S21 (360x800)
- [ ] Google Pixel 5 (393x851)

### Tablets
- [ ] iPad (768x1024) - Portrait
- [ ] iPad Pro 11" (834x1194)
- [ ] iPad Pro 12.9" (1024x1366)
- [ ] Samsung Galaxy Tab (800x1280)

### Landscape Mode
- [ ] All devices tested in landscape orientation

## Feature Testing

### Navigation
- [x] Header logo visible and clickable
- [x] Hamburger menu works on mobile
- [x] Mobile menu closes on route change
- [x] Mobile menu prevents body scroll when open
- [x] Tab navigation scrolls horizontally on small screens
- [x] Active tab is highlighted correctly
- [x] All nav items are touch-friendly (44x44px minimum)

### Trading Page
- [x] Asset selector dropdown is responsive
- [x] Chart resizes properly (400px mobile, 588px desktop)
- [x] Trading panel is accessible
- [x] Order type tabs scroll horizontally if needed
- [x] Buy/Sell buttons are large enough to tap
- [x] Leverage slider works on touch devices
- [x] Positions table scrolls horizontally

### Portfolio Page
- [x] Stats cards stack vertically on mobile
- [x] Action buttons wrap properly
- [x] Tab navigation scrolls horizontally
- [x] Balance table scrolls horizontally
- [x] All interactive elements are touch-friendly

### Vaults Page
- [x] Search bar is full width on mobile
- [x] Filters stack vertically on mobile
- [x] Tables scroll horizontally
- [x] Charts remain visible
- [x] Pagination controls are accessible

### Leaderboard Page
- [x] Search filters are responsive
- [x] Table scrolls horizontally
- [x] Trader information is readable
- [x] Pagination is touch-friendly

### Referrals Page
- [x] Action buttons wrap on mobile
- [x] Stats cards stack properly
- [x] Info sections are readable
- [x] Reward structure cards adapt to screen size

### Staking Page
- [x] Stats cards stack on mobile
- [x] Balance items wrap properly
- [x] Validator table scrolls horizontally
- [x] Tab navigation is accessible

## Performance Testing

### Loading Times
- [ ] Initial page load < 3 seconds on 4G
- [ ] Route changes < 500ms
- [ ] Suspense fallbacks display properly

### Interactions
- [ ] Buttons respond immediately to tap
- [ ] Dropdowns open/close smoothly
- [ ] Tabs switch without delay
- [ ] Forms are easy to fill on mobile
- [ ] No accidental taps due to small touch targets

### Visual Performance
- [ ] No layout shifts during load
- [ ] Images load progressively
- [ ] Animations are smooth (60fps)
- [ ] Scrolling is smooth
- [ ] No flickering or visual glitches

## Accessibility

### Touch Targets
- [x] All buttons min 44x44px
- [x] Links have adequate spacing
- [x] Form inputs are easy to tap

### Text Readability
- [x] Font sizes scale appropriately
- [x] Line heights are comfortable
- [x] Contrast ratios meet WCAG AA standards
- [x] Text doesn't overflow containers

### Forms & Inputs
- [ ] Virtual keyboard doesn't cover inputs
- [ ] Focus states are visible
- [ ] Error messages are clear
- [ ] Labels are associated with inputs

## Network Conditions

### Slow 3G
- [ ] Loading states display
- [ ] Content loads progressively
- [ ] Timeout handling works

### Offline
- [ ] Error messages are user-friendly
- [ ] Retry mechanisms work
- [ ] Cached content displays

## Browser Testing

### iOS Safari
- [ ] All features work
- [ ] No rendering issues
- [ ] Touch events work correctly

### Chrome Mobile
- [ ] All features work
- [ ] Performance is good
- [ ] DevTools shows no errors

### Samsung Internet
- [ ] All features work
- [ ] Layout is correct

### Firefox Mobile
- [ ] All features work
- [ ] No compatibility issues

## Edge Cases

### Small Screens (< 360px)
- [ ] Content doesn't break
- [ ] Navigation still works
- [ ] Text remains readable

### Large Text (Accessibility)
- [ ] Layout adapts to larger text
- [ ] No text overflow
- [ ] Spacing is maintained

### Portrait/Landscape Switching
- [ ] Layout recalculates correctly
- [ ] No visual glitches
- [ ] State is preserved

## Known Issues

### To Fix
- None currently

### Limitations
- Trading chart is a placeholder (real chart integration needed)
- Some features require backend integration
- Historical data is mocked

## Testing Tools

### Recommended
1. **Chrome DevTools**: Device toolbar (Ctrl+Shift+M)
2. **BrowserStack**: Real device testing
3. **Lighthouse**: Performance audits
4. **axe DevTools**: Accessibility testing

### Commands
```bash
# Dev mode with network throttling
npm run dev

# Production build test
npm run build && npm run preview
```

## Sign-off

- [ ] All critical paths tested
- [ ] No blocking issues found
- [ ] Performance meets targets
- [ ] Ready for production

**Tested by**: _______________
**Date**: _______________
**Notes**: _______________
