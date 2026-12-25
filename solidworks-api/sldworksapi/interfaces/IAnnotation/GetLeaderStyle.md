---
type: method
interface: IAnnotation
member: GetLeaderStyle
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2006 SP0
categories: [dimensions]
---

# IAnnotation.GetLeaderStyle

Gets the style of this leader.

## Signature

```csharp
System.Int32 GetLeaderStyle()
```

## Return Value

Style of the leader as defined by swLeaderStyle_e

## Remarks

Use IAnnotation::SetLeader3 to set the leader style.

## Availability

SOLIDWORKS 2006 FCS, Revision Number 14

## See Also

- `IAnnotation.GetDashedLeader`
- `IAnnotation.GetLeaderAllAround`
- `IAnnotation.GetLeaderCount`
- `IAnnotation.GetLeaderPerpendicular`
- `IAnnotation.GetLeaderPointsAtIndex`
- `IAnnotation.GetLeaderSide`
- `IAnnotation.GetMultiJogLeaderCount`
- `IAnnotation.GetMultiJogLeaders`
- `IAnnotation.BentLeaderLength`
- `IAnnotation.LeaderLineStyle`
- `IAnnotation.LeaderThickness`
- `IAnnotation.LeaderThicknessCustom`
- `IAnnotation.UseDocDispLeader`
