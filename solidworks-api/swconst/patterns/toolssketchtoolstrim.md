---
type: pattern
title: Tools > Sketch Tools > Trim
categories: [documents]
---

# Tools > Sketch Tools > Trim

[Picture on the help page: ToolsSketchToolsTrim.gif]

| Setting | Get/Set Methods | Return Value or <OnFlag> | Comments |
|---|---|---|---|
| Keep trimmed entities as construction geometry | IModelDocExtension::GetUserPreferenceToggle(swUserPreferenceToggle_e.swMakeTrimEntityConstruction); IModelDocExtension::SetUserPreferenceToggle(swUserPreferenceToggle_e.swMakeTrimEntityConstruction, <OnFlag>) | Boolean value |  |
| Ignore trimming of construction geometry | IModelDocExtension::GetUserPreferenceToggle(swUserPreferenceToggle_e.swIgnoreConstructionEntity); IModelDocExtension::SetUserPreferenceToggle(swUserPreferenceToggle_e.swIgnoreConstructionEntity, <OnFlag>) | Boolean value |  |
