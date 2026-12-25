---
type: pattern
title: File > Print3D
categories: [documents]
---

# File > Print3D

[Picture on the help page: FilePrint3D.gif]

| Setting | Get/Set Methods | Return Value or <Value> or <OnFlag> | Comment |
|---|---|---|---|
| Printer - Custom Printer - Width | ISldWorks::GetUserPreferenceDoubleValue(swUserPreferenceDoubleValue_e.swPrint3DBoxX); ISldWorks::SetUserPreferenceDoubleValue(swUserPreferenceDoubleValue_e.swPrint3DBoxX, <Value>) | Double value |  |
| Printer - Custom Printer - Depth | ISldWorks::GetUserPreferenceDoubleValue(swUserPreferenceDoubleValue_e.swPrint3DBoxY); ISldWorks::SetUserPreferenceDoubleValue(swUserPreferenceDoubleValue_e.swPrint3DBoxY, <Value>) | Double value |  |
| Printer - Custom Printer - Height | ISldWorks::GetUserPreferenceDoubleValue(swUserPreferenceDoubleValue_e.swPrint3DBoxZ); ISldWorks::SetUserPreferenceDoubleValue(swUserPreferenceDoubleValue_e.swPrint3DBoxZ, <Value>) | Double value |  |
