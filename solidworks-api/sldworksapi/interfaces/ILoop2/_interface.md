---
type: interface
interface: ILoop2
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [documents]
---

# ILoop2

Allows access to the owning face and to the list of edges and coedges contained in the loop.

## Examples

- [Get Sketch Regions (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Sketch_Regions_Example_VB.htm)
- [Get Sketch Regions (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Sketch_Regions_Example_VBNET.htm)
- [Get Sketch Regions (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Sketch_Regions_Example_CSharp.htm)

## See Also

- `IEdge`
- `ICoEdge`
- `IFace2`
- `DAssemblyDocEvents_FlipLoopNotifyEventHandler`
- `DPartDocEvents_FlipLoopNotifyEventHandler`

## Accessors

- `ICoEdge.GetLoop`
- `ICoEdge.IGetLoop2`
- `IEnumLoops2.Next`
- `IFace2.GetFirstLoop`
- `IFace2.IGetFirstLoop`
- `ILoop2.GetNext`
- `ILoop2.IGetNext`
- `ISelectionMgr.GetSelectedObjectLoop2`
- `ISimpleFilletFeatureData2.IGetLoops`
- `ISimpleFilletFeatureData2.Loops`
- `ISketchRegion.GetFirstLoop`
