---
type: method
interface: IFeatureManager
member: InsertStructuralWeldment2
returns: Feature
docset: sldworksapi
deprecated: true
since_version: 2005 SP0
categories: [features]
---

# IFeatureManager.InsertStructuralWeldment2

Obsolete. Superseded by IFeatureManager::InsertStructuralWeldment3.

## Signature

```csharp
Feature InsertStructuralWeldment2(System.String Path, System.Int32 EndCond, System.Double Angle, System.Boolean Merge)
```

## Parameters

- `Path` (System.String): Path, filename, and name of the type of structural member to insert
- `EndCond` (System.Int32): End condition as defined in swSolidworksWeldmentEndCondOptions_e
- `Angle` (System.Double): Angle of rotation of the sketch about the sketch segment
- `Merge` (System.Boolean): True to merge the bodies of the arc segments to the adjacent bodies, false to not

## Return Value

Pointer to the IFeature object

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## See Also

- `IStructuralMemberFeatureData`
- `IFeatureManager.InsertStructuralWeldment3`
