---
type: method
interface: IAnnotation
member: GetDashedLeader
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2006 SP0
categories: [dimensions]
---

# IAnnotation.GetDashedLeader

Gets whether this leader is a dashed line or a solid line.

## Signature

```csharp
System.Boolean GetDashedLeader()
```

## Return Value

True if leader is dashed line, false if it is solid line

## Remarks

A datum target symbol is the only type of annotation that uses dashed leaders. For all other types of annotations, this method returns false, which indicates that the leader is a solid line.

| Use... | To... |
|---|---|
| IAnnotation::GetLeaderStyle | Get leader characteristics |
| IAnnotation::SetLeader3 | Set leader characteristics |

## Availability

SOLIDWORKS 2006 FCS, Revision Number 14

## See Also

- `IAnnotation.GetLeaderAllAround`
- `IAnnotation.GetLeaderCount`
- `IAnnotation.GetLeaderPerpendicular`
- `IAnnotation.GetLeaderPointsAtIndex`
- `IAnnotation.GetMultiJogLeaderCount`
- `IAnnotation.GetMultiJogLeaders`
- `IAnnotation.GetLeaderSide`
- `IAnnotation.BentLeaderLength`
- `IAnnotation.LeaderLineStyle`
- `IAnnotation.LeaderThickness`
- `IAnnotation.LeaderThicknessCustom`
- `IAnnotation.UseDocDispLeader`
