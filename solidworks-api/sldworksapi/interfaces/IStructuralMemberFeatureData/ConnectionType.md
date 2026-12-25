---
type: property
interface: IStructuralMemberFeatureData
member: ConnectionType
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [features]
readonly: false
---

# IStructuralMemberFeatureData.ConnectionType

Gets or sets the type of corner treatment at the specified connection point of this structural member.

## Signature

```csharp
System.Int32 ConnectionType(SketchPoint AtPoint) {get; set;}
```

## Parameters

- `AtPoint` (SketchPoint): Connect point

## Return Value

Type of corner treatment as defined in swSolidworksWeldmentEndCondOptions_e

## Remarks

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## See Also

- `IStructuralMemberFeatureData.ApplyCornerTreatment`
- `IStructuralMemberFeatureData.CornerTreatmentType`
- `IStructuralMemberFeatureData.GetConnectionPoints`
- `IStructuralMemberFeatureData.GetConnectionPointsCount`
- `IStructuralMemberFeatureData.IGetConnectionPoints`
