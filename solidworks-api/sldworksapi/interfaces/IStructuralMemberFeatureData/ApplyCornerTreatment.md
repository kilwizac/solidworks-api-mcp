---
type: property
interface: IStructuralMemberFeatureData
member: ApplyCornerTreatment
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [features]
readonly: false
---

# IStructuralMemberFeatureData.ApplyCornerTreatment

Gets or sets whether or not to apply a corner treatment to this structural member.

## Signature

```csharp
System.Boolean ApplyCornerTreatment {get; set;}
```

## Return Value

True to apply corner treatment, false to not (see Remarks)

## Remarks

You must specify the type corner treatment before changing this property from false to true.

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## See Also

- `IStructuralMemberFeatureData.ConnectionType`
- `IStructuralMemberFeatureData.CornerTreatmentType`
- `IStructuralMemberFeatureData.GetConnectionPoints`
- `IStructuralMemberFeatureData.GetConnectionPointsCount`
- `IStructuralMemberFeatureData.IGetConnectionPoints`
