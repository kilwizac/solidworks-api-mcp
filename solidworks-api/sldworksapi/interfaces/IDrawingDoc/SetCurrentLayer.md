---
type: method
interface: IDrawingDoc
member: SetCurrentLayer
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 1999
categories: [core, drawings, ui]
---

# IDrawingDoc.SetCurrentLayer

Sets the current layer used by this document.

## Signature

```csharp
System.Boolean SetCurrentLayer(System.String Layername)
```

## Parameters

- `Layername` (System.String): Name of the layer

## Remarks

SOLIDWORKS creates subsequent items on the specified layer.

## Availability

SOLIDWORKS 1999 and later

## See Also

- `IDrawingDoc.ChangeComponentLayer`
- `IDrawingDoc.CreateLayer`
- `ILayer`
- `ILayerMgr`
