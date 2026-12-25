---
type: property
interface: IAnnotation
member: LeaderThicknessCustom
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [dimensions]
readonly: false
---

# IAnnotation.LeaderThicknessCustom

Gets or sets the leader's custom line thickness for this annotation.

## Signature

```csharp
System.Double LeaderThicknessCustom {get; set;}
```

## Return Value

Value for leader's custom line thickness

## Remarks

IAnnotation::UseDocDispLeader must be false for this property to have any effect.

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0

## See Also

- `IAnnotation.GetDashedLeader`
- `IAnnotation.GetLeaderAllAround`
- `IAnnotation.GetLeaderCount`
- `IAnnotation.GetLeaderPerpendicular`
- `IAnnotation.GetLeaderPointsAtIndex`
- `IAnnotation.GetLeaderSide`
- `IAnnotation.GetLeaderStyle`
- `IAnnotation.GetMultiJogLeaderCount`
- `IAnnotation.GetMultiJogLeaders`
- `IAnnotation.SetLeader3`
- `IAnnotation.BentLeaderLength`
- `IAnnotation.LeaderLineStyle`
- `IAnnotation.LeaderThickness`
