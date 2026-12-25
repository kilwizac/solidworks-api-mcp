---
type: method
interface: IStructuralMemberFeatureData
member: IGetConnectionPoints
returns: SketchPoint
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [features]
---

# IStructuralMemberFeatureData.IGetConnectionPoints

Gets the connection points for this structural member.

## Signature

```csharp
SketchPoint IGetConnectionPoints(System.Int32 Count)
```

## Parameters

- `Count` (System.Int32): Number of connection points

## Return Value

- in-process, unmanaged C++: Pointer to an array of sketch points representing the connection points

- VBA, VB.NET, C#, and C++/CLI: Not supported
  See In-process Methods for details about this type of method.

## Remarks

Call IStructuralMemberFeatureData::GetConnectionPointsCount before this method to get the value for Count.

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## See Also

- `IStructuralMemberFeatureData.GetConnectionPoints`
- `IStructuralMemberFeatureData.ApplyCornerTreatment`
- `IStructuralMemberFeatureData.ConnectionType`
- `IStructuralMemberFeatureData.CornerTreatmentType`
