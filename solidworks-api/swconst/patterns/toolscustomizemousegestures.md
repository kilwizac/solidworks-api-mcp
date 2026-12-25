---
type: pattern
title: Tools > Customize > Mouse Gestures
categories: [documents]
---

# Tools > Customize > Mouse Gestures

[Picture on the help page: ToolsCustomizeMouseGestures.gif]

| Setting | Get/Set Methods | Return Value or <Value> or <OnFlag> | Comments |
|---|---|---|---|
| Enable mouse gestures | ISldWorks::GetUserPreferenceToggle(swUserPreferenceToggle_e.swEnableMouseGestures); ISldWorks::SetUserPreferenceToggle(swUserPreferenceToggle_e.swEnableMouseGestures, <OnFlag>) | Boolean value |  |
