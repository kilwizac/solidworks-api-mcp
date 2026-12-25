---
type: method
interface: IDrawingDoc
member: CreateLayer2
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2015 SP0
categories: [core, drawings, ui]
---

# IDrawingDoc.CreateLayer2

Creates a layer for this document.

## Signature

```csharp
System.Boolean CreateLayer2(System.String Layername, System.String LayerDesc, System.Int32 LayerColor, System.Int32 LayerStyle, System.Int32 LayerWidth, System.Boolean BOn, System.Boolean BPrint)
```

## Parameters

- `Layername` (System.String): Layer name (see Remarks)
- `LayerDesc` (System.String): Description for the new layer
- `LayerColor` (System.Int32): COLORREF value specifying the color of items in this layer
- `LayerStyle` (System.Int32): Line style as defined in swLineStyles_e
- `LayerWidth` (System.Int32): Line width as defined in swLineWeights_e
- `BOn` (System.Boolean): True makes this layer visible, false makes it invisible
- `BPrint` (System.Boolean): True to print this layer when printing the document, false to not

## Return Value

True if the layer was created successfully, false if not

## Remarks

If this layer is not visible, then SOLIDWORKS does not display entities on the layer.

Do not use backslash or @ symbols in Layername.

## Availability

SOLIDWORKS 2015 FCS, Revision Number 23.0

## Examples

- [Create Layer for Selected View (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Layer_for_Selected_View_Example_VB.htm)
- [Create Layer for Selected View (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Layer_for_Selected_View_Example_VBNET.htm)
- [Create Layer for Selected View (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Layer_for_Selected_View_Example_CSharp.htm)

## See Also

- `IDrawingDoc.SetCurrentLayer`
- `ILayer`
- `ILayerMgr`
