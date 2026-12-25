---
type: method
interface: ILayerMgr
member: IGetLayer
returns: Layer
docset: sldworksapi
deprecated: false
since_version: 1999
categories: [drawings]
---

# ILayerMgr.IGetLayer

Gets the specified layer in this drawing document.

## Signature

```csharp
Layer IGetLayer(System.String NameIn)
```

## Parameters

- `NameIn` (System.String): Layer name

## Return Value

ILayer object

## Remarks

You can get the layer name by calling ILayerMgr::GetCurrentLayer, create a new layer calling ILayerMgr::AddLayer, or obtain a list of layer names by calling ILayerMgr::IGetLayerList.

## Availability

SOLIDWORKS 99, datecode 1999207

## See Also

- `ILayerMgr.GetLayer`
