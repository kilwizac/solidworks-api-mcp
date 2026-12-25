---
type: method
interface: IEdge
member: Display
returns: void
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [documents, geometry]
---

# IEdge.Display

Highlights this edge with the specified color.

## Signature

```csharp
void Display(System.Int32 Width, System.Double Red, System.Double Green, System.Double Blue, System.Boolean HighlightState)
```

## Parameters

- `Width` (System.Int32): Highlight width
- `Red` (System.Double): Red value of RGB value for the color, between 0 and 1
- `Green` (System.Double): Green value of RGB value for the color, between 0 and 1
- `Blue` (System.Double): Blue value if RGB value for the color, between 0 and 1
- `HighlightState` (System.Boolean): True if the edge is highlighted, false if not

## Remarks

To show the same edge with a different color, hide it and then set a different color. SOLIDWORKS shows the edge in the specified color until you hide it. Rotation, zoom, other repaint actions do not cause the edge to disappear.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## Examples

- [Add Highlighting to or Remove Highlighting From Edges (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_Highlighting_to_or_Remove_Highlight_from_Edges_Example_VB.htm)
- [Get Faces Affected by Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Faces_Affected_by_Feature_Example_VB.htm)

## See Also

- `IFace2.IHighlight`
- `IFace2.Highlight`
- `IVertex.Display`
- `IEdge.Highlight`
