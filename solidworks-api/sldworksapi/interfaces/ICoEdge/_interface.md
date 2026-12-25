---
type: interface
interface: ICoEdge
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [documents, geometry]
---

# ICoEdge

Allows access to the underlying edge and loop as well as various coedge data.

## Examples

- [Select Edges of All Holes on Face (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Select_Edges_of_All_Holes_on_Face_Example_VB.htm)
- [Select Edges of All Holes on Face (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Select_Edges_of_All_Holes_on_Face_Example_CSharp.htm)
- [Select Edges of All Holes on Face (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Select_Edges_of_All_Holes_on_Face_Example_VBNET.htm)

## See Also

- `IEnumCoEdges`
- `IEdge`
- `ILoop2`

## Accessors

- `ICoEdge.GetNext`
- `ICoEdge.IGetNext`
- `ICoEdge.GetPartner`
- `ICoEdge.IGetPartner`
- `IDiagnoseResult.GetCoEdgesAtGap`
- `IDiagnoseResult.IGetCoEdgesAtGap`
- `IEnumCoEdges.Next`
- `ILoop2.GetCoEdges`
- `ILoop2.IGetCoEdges`
- `ILoop2.GetFirstCoEdge`
- `ILoop2.IGetFirstCoEdge`
- `ISMGussetFeatureData.ReferenceLine`
