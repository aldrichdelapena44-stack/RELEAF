# RELEAF
## Final Browser Acceptance Testing

Tester:

Testing date:

Release ID:

Browser and version:

Operating system:

Device:

Website origin:

## Status Legend

- PASS: Expected behavior was observed.
- FAIL: Expected behavior was not observed.
- BLOCKED: Test could not be completed.
- NOT TESTED: No test evidence has been recorded.

Use disposable accounts for destructive tests.

## 1. Welcome and Homepage

| ID | Test | Expected Result | Status |
|---|---|---|---|
| U01 | Open Welcome | Original branding and entry controls | NOT TESTED |
| U02 | Mascot animation | Correct visual presentation | NOT TESTED |
| U03 | Create account | Local profile created | NOT TESTED |
| U04 | Login | Existing profile restored | NOT TESTED |
| U05 | Guest access | Anonymous profile available | NOT TESTED |
| U06 | Homepage | All approved sections visible | NOT TESTED |
| U07 | Global search | Matching educational results | NOT TESTED |
| U08 | Keyboard search | Keyboard interaction works | NOT TESTED |
| U09 | Navigation | Correct module opens | NOT TESTED |
| U10 | Footer animation | Correct botanical presentation | NOT TESTED |

## 2. Plantation Management

| ID | Test | Expected Result | Status |
|---|---|---|---|
| P01 | Plant directory | 30 original plants | NOT TESTED |
| P02 | Search plant | Matching records shown | NOT TESTED |
| P03 | Seasonal filter | Correct records shown | NOT TESTED |
| P04 | Plant detail | Correct image and specifications | NOT TESTED |
| P05 | Plant care | Three original care steps | NOT TESTED |
| P06 | Recommendations | Original seasonal groups | NOT TESTED |
| P07 | Seasonal guides | Three seasons | NOT TESTED |
| P08 | Season detail | Original crop descriptions | NOT TESTED |
| P09 | Soil directory | Five topics | NOT TESTED |
| P10 | Soil detail | Correct original content | NOT TESTED |

## 3. Pest Control

| ID | Test | Expected Result | Status |
|---|---|---|---|
| T01 | Pest overview | All learning destinations | NOT TESTED |
| T02 | Common pests | 30 original profiles | NOT TESTED |
| T03 | Search and filters | Correct matching pests | NOT TESTED |
| T04 | Pest detail | Correct original specifications | NOT TESTED |
| T05 | Characteristics mode | Correct characteristics view | NOT TESTED |
| T06 | Identification | Nine original blocks | NOT TESTED |
| T07 | Causes | Eight original entries | NOT TESTED |
| T08 | Prevention | Twelve original entries | NOT TESTED |
| T09 | Techniques | Twelve original entries | NOT TESTED |

## 4. Waste Management

| ID | Test | Expected Result | Status |
|---|---|---|---|
| W01 | Waste overview | Five learning destinations | NOT TESTED |
| W02 | Waste Classification | Three classifications | NOT TESTED |
| W03 | Biodegradable | Ten examples | NOT TESTED |
| W04 | Non-biodegradable | Eight examples | NOT TESTED |
| W05 | Recyclable | Eight examples | NOT TESTED |
| W06 | Waste segregation | Ten entries | NOT TESTED |
| W07 | Recyclable materials | Five groups and 16 examples | NOT TESTED |
| W08 | Recycling concepts | Four original practices | NOT TESTED |
| W09 | Recycling tips | Ten entries | NOT TESTED |

## 5. Persistent Accounts and Reminders

| ID | Test | Expected Result | Status |
|---|---|---|---|
| G01 | Save Eggplant reminder | Planting and harvest dates saved | NOT TESTED |
| G02 | Refresh webpage | Saved reminder remains | NOT TESTED |
| G03 | Profile activity | Correct planted count | NOT TESTED |
| G04 | Harvest due count | Correct date-based count | NOT TESTED |
| G05 | Notifications | Saved harvest schedule appears | NOT TESTED |
| G06 | Mark as read | Read state persists | NOT TESTED |
| G07 | Mark all as read | All harvest items become read | NOT TESTED |
| G08 | Change planting date | Changed schedule becomes unread | NOT TESTED |
| G09 | Rename account | Existing garden remains | NOT TESTED |
| G10 | Sign out and login | Saved account data restored | NOT TESTED |
| G11 | Switch account | Other account garden stays separate | NOT TESTED |
| G12 | Guest access | Separate guest garden | NOT TESTED |
| G13 | Remove reminder | Selected reminder removed | NOT TESTED |
| G14 | Reset test profile | Selected profile data removed | NOT TESTED |
| G15 | Other test account | Its records remain intact | NOT TESTED |

## 6. Camera and Media

| ID | Test | Expected Result | Status |
|---|---|---|---|
| M01 | Enable camera | Permission requested | NOT TESTED |
| M02 | Deny permission | Helpful error and file fallback | NOT TESTED |
| M03 | Allow permission | Actual live preview | NOT TESTED |
| M04 | Take photo | Photo saved | NOT TESTED |
| M05 | Photo Gallery | Actual saved photograph | NOT TESTED |
| M06 | Refresh webpage | Photo remains | NOT TESTED |
| M07 | Start recording | Actual recording begins | NOT TESTED |
| M08 | Stop and Save | Video saved | NOT TESTED |
| M09 | Video Viewer | Supported video plays | NOT TESTED |
| M10 | Microphone option | Permission requested when selected | NOT TESTED |
| M11 | Cancel recording | Unfinished video discarded | NOT TESTED |
| M12 | Leave camera page | Camera tracks stopped | NOT TESTED |
| M13 | Switch camera | Alternate preference requested | NOT TESTED |
| M14 | File selection | Supported local media saved | NOT TESTED |
| M15 | Homepage spotlight | Actual current-profile media | NOT TESTED |
| M16 | Switch accounts | Other profile media not displayed | NOT TESTED |
| M17 | Delete media | Selected saved copy removed | NOT TESTED |
| M18 | Profile reset | Active owner's saved media removed | NOT TESTED |

## 7. Information Pages

| ID | Test | Expected Result | Status |
|---|---|---|---|
| I01 | FAQ | Six expandable questions | NOT TESTED |
| I02 | About | Six permitted sections | NOT TESTED |
| I03 | About privacy | Unauthorized contact data absent | NOT TESTED |
| I04 | Terms | Nine original clauses | NOT TESTED |

## 8. Offline and Installation

| ID | Test | Expected Result | Status |
|---|---|---|---|
| O01 | Manifest | Correct name and application icons | NOT TESTED |
| O02 | Service Worker | Activated and controlling page | NOT TESTED |
| O03 | Cache Storage | Current release cache exists | NOT TESTED |
| O04 | Offline reload | Application shell loads | NOT TESTED |
| O05 | Offline plant content | Original images and records available | NOT TESTED |
| O06 | Offline pest content | Original images and records available | NOT TESTED |
| O07 | Offline waste content | Original examples available | NOT TESTED |
| O08 | Offline search | Search remains functional | NOT TESTED |
| O09 | Offline reminder save | Local reminder persists | NOT TESTED |
| O10 | Offline saved media | IndexedDB media remains accessible | NOT TESTED |
| O11 | Local typography | No external font requests | NOT TESTED |
| O12 | Install application | Supported browser installation works | NOT TESTED |

## 9. Responsive and Accessible Behavior

| ID | Test | Expected Result | Status |
|---|---|---|---|
| A01 | Desktop layout | Approved interface presentation | NOT TESTED |
| A02 | Tablet layout | Readable responsive grids | NOT TESTED |
| A03 | Mobile layout | No unintended horizontal overflow | NOT TESTED |
| A04 | Keyboard navigation | Controls reachable and operable | NOT TESTED |
| A05 | Visible focus | Clear keyboard focus indication | NOT TESTED |
| A06 | Reduced motion | Nonessential animations suppressed | NOT TESTED |
| A07 | 200 percent zoom | Essential content remains usable | NOT TESTED |
| A08 | Browser console | No unexpected application errors | NOT TESTED |

## 10. Evidence Record

Record actual screenshot or recording filenames
for completed test cases.

Example evidence names:

    U01-welcome.png
    P04-plant-detail.png
    T04-pest-detail.png
    W03-biodegradable.png
    G05-harvest-notification.png
    M04-camera-photo.png
    M06-persistent-photo.png
    O02-service-worker.png
    O04-offline-homepage.png

Do not include personal or unauthorized contact
information in defense screenshots.

## 11. Acceptance Summary

Total cases:

Passed:

Failed:

Blocked:

Not tested:

Outstanding issues:

Tester decision:

Reviewer approval:

Public deployment approval:

Only mark acceptance complete when the actual
results and remaining limitations have been reviewed.
