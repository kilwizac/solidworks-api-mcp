---
type: method
interface: IFamilyTableFeature
member: GetUseAllConfigurations
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2026 SP0
categories: [drawings, features]
---

# IFamilyTableFeature.GetUseAllConfigurations

Gets whether all configurations are used in this family table feature.

## Signature

```csharp
System.Boolean GetUseAllConfigurations()
```

## Return Value

True if all configurations are used, false if only some are used.

## Remarks

Use IFamilyTableFeature::GetConfigurations to obtain the configurations used in this feature.

## Availability

SOLIDWORKS 2026 FCS, Revision Number 34
