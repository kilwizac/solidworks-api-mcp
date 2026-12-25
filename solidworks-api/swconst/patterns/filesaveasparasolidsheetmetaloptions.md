---
type: pattern
title: File > Save As > Save as type > Parasolid or Parasolid Binary > Save > Export
categories: [documents]
---

# File > Save As > Save as type > Parasolid or Parasolid Binary > Save > Export

[Picture on the help page: FileSaveAsParasolidSMExportOptions.gif]

| Setting | Get/Set Methods | Return Value or <Value> or <OnFlag> | Comment |
|---|---|---|---|
| Export sheet metal part in flattened mode | ISldWorks::GetUserPreferenceToggle(swUserPreferenceToggle_e.swPartExportFlatPattern); ISldWorks::SetUserPreferenceToggle(swUserPreferenceToggle_e.swPartExportFlatPattern, <OnFlag>) | Boolean value | Specifies whether to a export sheet metal part in flattened mode or not; for sheet metal parts only |
