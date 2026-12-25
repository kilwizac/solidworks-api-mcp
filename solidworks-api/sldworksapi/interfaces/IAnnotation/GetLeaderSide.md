---
type: method
interface: IAnnotation
member: GetLeaderSide
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 1999
categories: [dimensions]
---

# IAnnotation.GetLeaderSide

Gets the leader attachment side setting for this annotation.

## Signature

```csharp
System.Int32 GetLeaderSide()
```

## Return Value

Leader side as define in swLeaderSide_e

## Remarks

The leader attachment side setting is a characteristic of the annotation, not of individual leaders. Therefore, you can get or set it regardless of whether leaders are currently displayed.

| Use... | To... |
|---|---|
| IAnnotation::GetLeaderStyle | Get leader characteristics |
| IAnnotation::SetLeader3 | Set leader characteristics |

## Availability

SOLIDWORKS 99, datecode 1999207

## See Also

- `IAnnotation.GetDashedLeader`
- `IAnnotation.GetLeaderAllAround`
- `IAnnotation.GetLeaderCount`
- `IAnnotation.GetLeaderPerpendicular`
- `IAnnotation.GetLeaderPointsAtIndex`
- `IAnnotation.GetMultiJogLeaderCount`
- `IAnnotation.GetMultiJogLeaders`
- `IAnnotation.BentLeaderLength`
- `IAnnotation.LeaderLineStyle`
- `IAnnotation.LeaderThickness`
- `IAnnotation.LeaderThicknessCustom`
- `IAnnotation.UseDocDispLeader`
