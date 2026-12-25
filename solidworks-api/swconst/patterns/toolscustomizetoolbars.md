---
type: pattern
title: Tools > Customize > Toolbars
categories: [documents]
---

# Tools > Customize > Toolbars

This topic contains two tables. The information in the table:
- appearing immediately after the screen capture of the dialog corresponds to the settings on that dialog.
  titled Obsolete Enumerators contains enumerators that previously appeared on the dialog but are now obsolete.

[Picture on the help page: ToolsCustomizeToolbars.gif]

| Setting | Get/Set Methods | Return Value or <Value> or <OnFlag> | Comments |
|---|---|---|---|
| Options - Icon size | ISldWorks::GetUserPreferenceIntegerValue(swUserPreferenceIntegerValue_e.swButtonSize); ISldWorks::SetUserPreferenceIntegerValue(swUserPreferenceIntegerValue_e.swButtonSize, swButtonSize_e.<Value>) | See swButtonSize_e for valid options |  |

Obsolete Enumerators

| Enumerator | Comment |
|---|---|
| swTextSizeUseOperatingSystemScale | Obsolete; specified whether to use operating system scale |
| swTextSize | Obsolete; specified the text size |
