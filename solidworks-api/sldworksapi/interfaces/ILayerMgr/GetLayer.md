---
type: method
interface: ILayerMgr
member: GetLayer
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 1999
categories: [drawings]
---

# ILayerMgr.GetLayer

Gets the specified layer in this drawing document.

## Signature

```csharp
System.Object GetLayer(System.String NameIn)
```

## Parameters

- `NameIn` (System.String): Layer name

## Return Value

Layer

## Remarks

You can get the layer name by calling ILayerMgr::GetCurrentLayer, create a new layer calling ILayerMgr::AddLayer, or obtain a list of layer names by calling ILayerMgr::GetLayerList.

## Availability

SOLIDWORKS 99, Revision Number 1999207

## Examples

- [Determine If Layer Is Visible (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Determine_if_Layer_is_Visible_Example_VB.htm)
- [Get Layers (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Layers_Example_CSharp.htm)
- [Get Layers (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Layers_Example_VBNET.htm)
- [Get Layers (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Layers_Example_VB.htm)

## See Also

- `ILayerMgr.IGetLayer`
