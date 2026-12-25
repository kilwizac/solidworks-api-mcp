---
type: pattern
title: Window > Viewport
categories: [documents]
---

# Window > Viewport

[Picture on the help page: DP_toolbar_window_menu.gif]

| Setting | Get/Set Methods | Return Value or <Value> | Comment |
|---|---|---|---|
| Four View | IModelDocExtension::GetUserPreferenceToggle(swUserPreferenceToggle_e.swFourViewportProjectionType, swUserPreferenceOption_e.swDetailingNoOptionSpecified); IModelDocExtension::SetUserPreferenceToggle(swUserPreferenceToggle_e.swFourViewportProjectionType, swUserPreferenceOption_e.swDetailingNoOptionSpecified, <Value> | Boolean value | Specifies whether to view the model or drawing in four viewports |
