---
type: property
interface: IAnnotation
member: UseDocDispLeader
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [dimensions]
readonly: false
---

# IAnnotation.UseDocDispLeader

Gets or sets whether to use the document's leader's line style and thickness or a specified line style and thickness for this annotation.

## Signature

```csharp
System.Boolean UseDocDispLeader {get; set;}
```

## Return Value

True to use the document's leaders' line style and thickness, false to use a specified line style and thickness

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
- `IAnnotation.LeaderThicknessCustom`
