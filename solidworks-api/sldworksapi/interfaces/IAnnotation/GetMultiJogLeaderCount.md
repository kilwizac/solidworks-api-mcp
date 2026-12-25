---
type: method
interface: IAnnotation
member: GetMultiJogLeaderCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2008 SP1
categories: [dimensions]
---

# IAnnotation.GetMultiJogLeaderCount

Gets the number of multi-jog leaders on this annotation.

## Signature

```csharp
System.Int32 GetMultiJogLeaderCount()
```

## Remarks

Call this method before calling IAnnotation::IGetMultiJogLeaders to determine the size of the array for that method.

## Availability

SOLIDWORKS 2008 SP1, Revision Number 16.1

## See Also

- `IAnnotation.GetDashedLeader`
- `IAnnotation.GetLeaderAllAround`
- `IAnnotation.GetLeaderCount`
- `IAnnotation.GetLeaderPerpendicular`
- `IAnnotation.GetLeaderPointsAtIndex`
- `IAnnotation.GetLeaderSide`
- `IAnnotation.GetLeaderStyle`
- `IAnnotation.GetMultiJogLeaders`
- `IAnnotation.SetLeader3`
- `IAnnotation.BentLeaderLength`
- `IAnnotation.LeaderLineStyle`
- `IAnnotation.LeaderThickness`
- `IAnnotation.LeaderThicknessCustom`
- `IAnnotation.UseDocDispLeader`
