---
type: property
interface: IAnnotation
member: BentLeaderLength
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2017 SP0
categories: [dimensions]
readonly: false
---

# IAnnotation.BentLeaderLength

Gets or sets the length of the bent leader for this annotation.

## Signature

```csharp
System.Double BentLeaderLength {get; set;}
```

## Return Value

Length of the bent leader or -1 (see Remarks)

## Remarks

This property returns -1 if:
- this type of annotation does not support bent leaders,
- this annotation does not have a bent leader, or
- the length of the bent leader is set by a document property.

## Availability

SOLIDWORKS 2017 FCS, Revision Number 25.0

## Examples

- [Insert GTol (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_GTol_Example_CSharp.htm)
- [Insert GTol (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_GTol_Example_VBNET.htm)
- [Insert GTol (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_GTol_Example_VB.htm)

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
- `IAnnotation.LeaderLineStyle`
- `IAnnotation.LeaderThickness`
- `IAnnotation.LeaderThicknessCustom`
- `IAnnotation.UseDocDispLeader`
