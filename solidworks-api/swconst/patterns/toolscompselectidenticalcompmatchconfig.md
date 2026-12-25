---
type: pattern
title: Tools > Component Selection > Select Identical Components
categories: [documents]
---

# Tools > Component Selection > Select Identical Components

[Picture on the help page: ToolsCompSelectIdenticalCompMatchConfig.gif]

| Setting | Get/Set Methods | Return Value or <OnFlag> | Comments |
|---|---|---|---|
| Options - Match configuration names | IModelDocExtension::GetUserPreferenceToggle(swUserPreferenceToggle_e.swMatchConfigurationNames); IModelDocExtension::SetUserPreferenceToggle(swUserPreferenceToggle_e.swMatchConfigurationNames, <OnFlag>) | Boolean value | Specifies whether to match configuration names; valid only for assemblies |
