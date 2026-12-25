---
type: method
interface: ISketchSegment
member: IsBendLine
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2010 SP0
categories: [sketches]
---

# ISketchSegment.IsBendLine

Gets whether the sketch segment is a bendline.

## Signature

```csharp
System.Boolean IsBendLine()
```

## Return Value

True if the sketch segment is a bendline, false if not

## Availability

SOLIDWORKS 2010 FCS, Revision Number 18.0

## Examples

- [Get Tangent Edges of Bendlines (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Tangent_Edges_of_Bendlines_Example_VBNET.htm)
- [Get Tangent Edges of Bendlines (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Tangent_Edges_of_Bendlines_Example_VB.htm)
- [Get Tangent Edges of Bendlines (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Tangent_Edges_of_Bendlines_Example_CSharp.htm)

## See Also

- `IView.GetBendLineCount`
- `IView.GetBendLines`
- `IView.IGetBendLines`
