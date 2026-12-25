---
type: method
interface: IView
member: GetRelatedTangentEdges
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2010 SP0
categories: [drawings, geometry, ui]
---

# IView.GetRelatedTangentEdges

Gets the visible tangent edges for the specified bendline in a flat-pattern drawing view.

## Signature

```csharp
System.Object GetRelatedTangentEdges(System.Object BendLine)
```

## Parameters

- `BendLine` (System.Object): Bendline whose visible tangent edges you want (see Remarks)

## Return Value

Array of visible tangent edges for the specified bendline

## Remarks

Hidden tangent edges are not returned by this method. Use IDrawingDoc::ViewTangentEdges to change the visibility of tangent edges in a drawing.

Call IView::GetBendLineCount to get the number of bendlines in a flat-pattern drawing view. Call IView::GetBendLines or IView::IGetBendLines to get an array of bendlines for a flat-pattern drawing view. Use the value returned by IView::GetBendLineCount to determine the index of the bendline in the array of bendlines you want.

## Availability

SOLIDWORKS 2010 FCS, Revision Number 18.0

## Examples

- [Get Tangent Edges of Bendlines (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Tangent_Edges_of_Bendlines_Example_VBNET.htm)
- [Get Tangent Edges of Bendlines (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Tangent_Edges_of_Bendlines_Example_VB.htm)
- [Get Tangent Edges of Bendlines (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Tangent_Edges_of_Bendlines_Example_CSharp.htm)

## See Also

- `IView.GetRelatedTangentEdgeCount`
- `IView.IGetRelatedTangentEdges`
