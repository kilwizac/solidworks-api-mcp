---
type: method
interface: IStructuralMemberFeatureData
member: GetConnectionPointsCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [features]
---

# IStructuralMemberFeatureData.GetConnectionPointsCount

Gets the number of sketch points for this structural member.

## Signature

```csharp
System.Int32 GetConnectionPointsCount()
```

## Return Value

Number of sketch points

## Remarks

Call this method before calling IStructuralMemberFeatureData::IGetConnectionPoints to get the size of the array for that method.

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## See Also

- `IStructuralMemberFeatureData.GetConnectionPoints`
- `IStructuralMemberFeatureData.ApplyCornerTreatment`
- `IStructuralMemberFeatureData.ConnectionType`
- `IStructuralMemberFeatureData.CornerTreatmentType`
