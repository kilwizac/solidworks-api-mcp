---
type: property
interface: IFeatureManager
member: HideComponentSingleConfigurationOrDisplayStateNames
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2022 SP1
categories: [features]
readonly: false
---

# IFeatureManager.HideComponentSingleConfigurationOrDisplayStateNames

Gets or sets whether to hide a component's only configuration or display state.

## Signature

```csharp
System.Boolean HideComponentSingleConfigurationOrDisplayStateNames {get; set;}
```

## Return Value

True to hide the single configuration or display state, false to display it

## Remarks

This property:
- Works in both SOLIDWORKS Design and SOLIDWORKS Design connected to the 3DEXPERIENCE platform.
- Is analogous to the Do not show Configuration or Display State name if only one exists check box on the Component Name and Description dialog that appears after right-clicking on the top-level component in the FeatureManager design tree and selecting Tree Display > Component Name and Description.

## Availability

SOLIDWORKS 2022 SP1 and later

## Examples

- [IFeatureManager::SetComponentIdentifiers](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IFeatureManager~SetComponentIdentifiers.html)
