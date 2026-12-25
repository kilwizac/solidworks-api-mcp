---
type: method
interface: ILayerMgr
member: SetCurrentLayer
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 1999
categories: [drawings]
---

# ILayerMgr.SetCurrentLayer

Sets the current (or active) layer in this drawing document.

## Signature

```csharp
System.Int32 SetCurrentLayer(System.String NameIn)
```

## Parameters

- `NameIn` (System.String): Name of the layer to become the active layer

## Return Value

1 if the active layer was changed to the specified layer, 0 if not

## Availability

SOLIDWORKS 99, datecode 1999207

## See Also

- `ILayerMgr.GetCurrentLayer`
