---
type: property
interface: IAnnotation
member: LeaderThickness
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [dimensions]
readonly: false
---

# IAnnotation.LeaderThickness

Gets or sets the leader's line thickness for this annotation.

## Signature

```csharp
System.Int32 LeaderThickness {get; set;}
```

## Return Value

Leader's line thickness as defined by swLineWeights_e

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
- `IAnnotation.LeaderThicknessCustom`
