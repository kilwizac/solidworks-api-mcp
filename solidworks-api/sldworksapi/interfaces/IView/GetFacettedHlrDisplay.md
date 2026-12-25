---
type: method
interface: IView
member: GetFacettedHlrDisplay
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [drawings, geometry, ui]
---

# IView.GetFacettedHlrDisplay

Gets whether HLR/HLV (Hidden Lines Removed/Hidden Lines Visible) edges should be displayed faceted in the view.

## Signature

```csharp
System.Boolean GetFacettedHlrDisplay()
```

## Return Value

True if the edges should be displayed faceted, false if not

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0

## Examples

- [Get Whether HLR/HLV Edges are Displayed Faceted (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Whether_HLR_HLV_Edges_Are_Displayed_Faceted_Example_VB.htm)

## See Also

- `IView.GetDisplayEdgesInShadedMode`
- `IView.GetDisplayMode2`
- `IView.GetDisplayTangentEdges2`
- `IView.SetDisplayMode3`
- `IView.SetDisplayTangentEdges2`
- `IView.UpdateViewDisplayGeometry`
