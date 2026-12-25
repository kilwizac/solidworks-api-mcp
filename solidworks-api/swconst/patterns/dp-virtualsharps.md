---
type: pattern
title: Document Properties > Virtual Sharps
categories: [documents]
---

# Document Properties > Virtual Sharps

[Picture on the help page: DP_VirtualSharps.gif]

| Setting | Get/Set Methods | Return Value or <Value> | Comments |
|---|---|---|---|
| Virtual sharp style | IModelDocExtension::GetUserPreferenceInteger(swUserPreferenceIntegerValue_e.swDetailingVirtualSharpStyle, swUserPreferenceOption_e.swDetailingNoOptionSpecified); IModelDocExtension::SetUserPreferenceInteger(swUserPreferenceIntegerValue_e.swDetailingVirtualSharpStyle, swUserPreferenceOption_e.swDetailingNoOptionSpecified, swDetailingVirtualSharp_e.<Value>) | See swDetailingVirtualSharp_e for valid options | Specifies display options for virtual sharps |
