---
type: method
interface: ILayerMgr
member: GetCurrentLayer
returns: System.String
docset: sldworksapi
deprecated: false
since_version: 1999
categories: [drawings]
---

# ILayerMgr.GetCurrentLayer

Gets the name of the current (active) layer in this drawing document.

## Signature

```csharp
System.String GetCurrentLayer()
```

## Return Value

Name of the active layer

## Remarks

If an empty string is returned, then there is no active layer and -None- is displayed in the Layer toolbar.

To access information about a layer, get the ILayer object by passing the layer name to ILayerMgr::GetLayer.

To change the currently active layer, use ILayerMgr::SetCurrentLayer.

## Availability

SOLIDWORKS 99, datecode 1999207

## Examples

- [Get Layers (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Layers_Example_VB.htm)

## See Also

- `ILayerMgr.SetCurrentLayer`
