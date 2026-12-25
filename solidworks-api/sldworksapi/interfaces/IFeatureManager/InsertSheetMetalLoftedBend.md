---
type: method
interface: IFeatureManager
member: InsertSheetMetalLoftedBend
returns: Feature
docset: sldworksapi
deprecated: true
since_version: 2003 SP0
categories: [features]
---

# IFeatureManager.InsertSheetMetalLoftedBend

Obsolete. Superseded by IFeatureManager::InsertSheetMetalLoftedBend2.

## Signature

```csharp
Feature InsertSheetMetalLoftedBend(System.Int32 ThickDirType, System.Double Thickness)
```

## Parameters

- `ThickDirType` (System.Int32):

  Toggles the thickening direction:
  - 0 = outside
  - 1 = inside (default value)
- `Thickness` (System.Double): Thickness of the bend

## Return Value

Pointer to the lofted-bend feature in the sheet metal part

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0

## See Also

- `ILoftFeatureData`
- `ISheetMetalFeatureData`
