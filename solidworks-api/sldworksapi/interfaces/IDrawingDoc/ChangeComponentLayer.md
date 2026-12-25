---
type: method
interface: IDrawingDoc
member: ChangeComponentLayer
returns: void
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [core, drawings, ui]
---

# IDrawingDoc.ChangeComponentLayer

Puts the selected components on the specified layer.

## Signature

```csharp
void ChangeComponentLayer(System.String Layername, System.Boolean AllViews)
```

## Parameters

- `Layername` (System.String): Name of layer for components
- `AllViews` (System.Boolean): True changes the component layer for all views in the drawing, false changes only the selected view

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## Examples

- [Create Layer for Selected View (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Layer_for_Selected_View_Example_VB.htm)

## See Also

- `IDrawingDoc.OnComponentProperties`
- `IDrawingDoc.ResolveOutOfDateLightWeightComponents`
- `IComponent2`
