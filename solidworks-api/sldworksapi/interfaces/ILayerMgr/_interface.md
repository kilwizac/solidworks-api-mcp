---
type: interface
interface: ILayerMgr
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [drawings]
---

# ILayerMgr

Allows you to manage a drawing document's layers.

## Remarks

Each drawing document has its own ILayerMgr object and its own ILayer objects. The ILayerMgr interface provides functions that allow you to manipulate and work with individual layers. This includes adding layers, setting the current layer, obtaining specific layers, etc.

Layers are only supported in SOLIDWORKS drawing documents.

## Examples

- [Get Layers (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Layers_Example_CSharp.htm)
- [Get Layers (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Layers_Example_VBNET.htm)
- [Get Layers (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Layers_Example_VB.htm)

## See Also

- `IDrawingDoc`

## Accessors

- `IModelDoc2.GetLayerManager`
- `IModelDoc2.IGetLayerManager`
