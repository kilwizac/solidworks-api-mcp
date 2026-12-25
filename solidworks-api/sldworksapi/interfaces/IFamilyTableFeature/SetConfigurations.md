---
type: method
interface: IFamilyTableFeature
member: SetConfigurations
returns: void
docset: sldworksapi
deprecated: false
since_version: 2026 SP0
categories: [drawings, features]
---

# IFamilyTableFeature.SetConfigurations

Sets the configurations to use for this family table feature.

## Signature

```csharp
void SetConfigurations(System.Object ConfigArray, System.Object VisibilityArray)
```

## Parameters

- `ConfigArray` (System.Object): Array of configurations
- `VisibilityArray` (System.Object): Array of booleans indicating visiblity, in order, of ConfigArray items; null or Nothing to indicate that all configurations are visible

## Remarks

This method is valid only if IFamilyTableFeature::GetUseAllConfigurations is set to false.

## Availability

SOLIDWORKS 2026 FCS, Revision Number 34
