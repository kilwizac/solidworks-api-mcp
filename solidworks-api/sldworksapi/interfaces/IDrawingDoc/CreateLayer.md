---
type: method
interface: IDrawingDoc
member: CreateLayer
returns: System.Boolean
docset: sldworksapi
deprecated: true
since_version: 1999
categories: [core, drawings, ui]
---

# IDrawingDoc.CreateLayer

Obsolete. Superseded by IDrawingDoc::CreateLayer2.

## Signature

```csharp
System.Boolean CreateLayer(System.String Layername, System.String LayerDesc, System.Int32 LayerColor, System.Int32 LayerStyle, System.Int32 LayerWidth, System.Boolean BOn)
```

## Parameters

- `Layername` (System.String): Layer name (see Remarks)
- `LayerDesc` (System.String): Description for the new layer
- `LayerColor` (System.Int32): COLORREF value specifying the color of items in this layer
- `LayerStyle` (System.Int32): Line style as defined in swLineStyles_e
- `LayerWidth` (System.Int32): Line width as defined in swLineWeights_e
- `BOn` (System.Boolean): True makes this layer visible, false makes it invisible

## Return Value

True if the layer was created successfully, false if not

## Remarks

If this layer is not visible, then SOLIDWORKS does not display entities on the layer.

Do not use the backslash (/) or at sign (@) symbols in LayerName.

## Availability

SOLIDWORKS 99, datecode 1999207

## See Also

- `IDrawingDoc.SetCurrentLayer`
- `ILayer`
- `ILayerMgr`
