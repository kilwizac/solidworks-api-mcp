---
type: pattern
title: Macro Features, Configurations, and Dimensions
categories: [documents]
---

# Macro Features, Configurations, and Dimensions

Macro Features and Configurations

When working with configurable dimensions and a macro feature, only your edit definition function should take into consideration configurations. In your edit definition function, you can use IDimension::SetSystemValue3 or IDimension::ISetSystemValue3 to modify dimensions values as per the user’s changes. This is similar to how it works in the SOLIDWORKS Design user-interface when modifying feature dimensions across configurations.

Your rebuild function should not attempt to modify dimensions across configurations.

## See Also

- Macro Feature Functions: Edit Definition Function
- Macro Feature Functions: Rebuild Function
