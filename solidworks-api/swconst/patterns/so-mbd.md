---
type: pattern
title: System Options > MBD
categories: [documents]
---

# System Options > MBD

The following MBD settings are not supported in SOLIDWORKS Design connected to the 3DEXPERIENCE platform.

[Picture on the help page: SO_MBD.gif]

| Setting | Get/Set Methods | Return Value or <Value> or <OnFlag> | Comment |
|---|---|---|---|
| Allow editing of Templates for 3DPDF's | ISldWorks::GetUserPreferenceToggle(swUserPreferenceToggle_e.swEdit3DPDFTemplate); ISldWorks::SetUserPreferenceToggle(swUserPreferenceToggle_e.swEdit3DPDFTemplate, <OnFlag>) | Boolean value |  |
