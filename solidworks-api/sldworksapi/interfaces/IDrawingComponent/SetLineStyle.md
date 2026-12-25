---
type: method
interface: IDrawingComponent
member: SetLineStyle
returns: void
docset: sldworksapi
deprecated: false
since_version: 2012 SP0
categories: [drawings]
---

# IDrawingComponent.SetLineStyle

Sets the line style for the drawing component.

## Signature

```csharp
void SetLineStyle(System.Int32 LineFontOption, System.Int32 Style)
```

## Parameters

- `LineFontOption` (System.Int32): Line font style of the component as defined in swDrawingComponentLineFontOption_e
- `Style` (System.Int32): Line style as defined in swLineStyles_e

## Availability

SOLIDWORKS 2012 FCS, Revision Number 20.0

## Examples

- [Get Components in Drawing View (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Components_in_Drawing_View_Example_CSharp.htm)
- [Get Components in Drawing View (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Components_in_Drawing_View_Example_VBNET.htm)
- [Get Components in Drawing View (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Components_in_Drawing_View_Example_VB.htm)

## See Also

- `IDrawingComponent.GetLineStyle`
- `IDrawingComponent.GetLineThickness`
- `IDrawingComponent.SetLineThickness`
- `IDrawingComponent.UseDocumentDefaults`
