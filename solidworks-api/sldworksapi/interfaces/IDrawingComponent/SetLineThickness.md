---
type: method
interface: IDrawingComponent
member: SetLineThickness
returns: void
docset: sldworksapi
deprecated: false
since_version: 2012 SP0
categories: [drawings]
---

# IDrawingComponent.SetLineThickness

Sets the line thickness for the drawing component.

## Signature

```csharp
void SetLineThickness(System.Int32 LineFontOption, System.Int32 LineWeights, System.Double Thickness)
```

## Parameters

- `LineFontOption` (System.Int32): Line font style of the component as defined in swDrawingComponentLineFontOption_e
- `LineWeights` (System.Int32): Line weight style as defined in swLineWeights_e
- `Thickness` (System.Double): Thickness of line; only valid if LineWeights set to swLW_CUSTOM

## Availability

SOLIDWORKS 2012 FCS, Revision Number 20.0

## Examples

- [Get Components in Drawing View (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Components_in_Drawing_View_Example_CSharp.htm)
- [Get Components in Drawing View (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Components_in_Drawing_View_Example_VBNET.htm)
- [Get Components in Drawing View (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Components_in_Drawing_View_Example_VB.htm)

## See Also

- `IDrawingComponent.GetLineThickness`
- `IDrawingComponent.GetLineStyle`
- `IDrawingComponent.SetLineStyle`
- `IDrawingComponent.UseDocumentDefaults`
