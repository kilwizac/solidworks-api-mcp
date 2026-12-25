---
type: pattern
title: Tools > Evaluate > Mass Properties
categories: [documents]
---

# Tools > Evaluate > Mass Properties

[Picture on the help page: ToolsEvaluateMassProperties.gif]

| Setting | Get/Set Methods | Return Value or <OnFlag> | Comments |
|---|---|---|---|
| Options - Inertia Tensor (Crossproduct Convention) | IModelDocExtension::GetUserPreferenceToggle(swUserPreferenceToggle_e.swUsePositiveInertiaTensorNotation); IModelDocExtension::SetUserPreferenceToggle(swUserPreferenceToggle_e.swUsePositiveInertiaTensorNotation, <OnFlag>) | Boolean value | True for Positive Tensor Notation; false for Negative Tensor Notation |
