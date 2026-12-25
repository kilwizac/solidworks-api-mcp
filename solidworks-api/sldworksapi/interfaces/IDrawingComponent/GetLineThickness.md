---
type: method
interface: IDrawingComponent
member: GetLineThickness
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2012 SP0
categories: [drawings]
---

# IDrawingComponent.GetLineThickness

Gets the line thickness for the drawing component.

## Signature

```csharp
System.Int32 GetLineThickness(System.Int32 LineFontOption, out System.Double Thickness)
```

## Parameters

- `LineFontOption` (System.Int32): Line font style of the component as defined in swDrawingComponentLineFontOption_e
- `Thickness` (System.Double): Thickness of line

## Return Value

Line weight style as defined in swLineWeights_e

## Availability

SOLIDWORKS 2012 FCS, Revision Number 20.0

## Examples

- [Get Components in Drawing View (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Components_in_Drawing_View_Example_CSharp.htm)
- [Get Components in Drawing View (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Components_in_Drawing_View_Example_VBNET.htm)
- [Get Components in Drawing View (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Components_in_Drawing_View_Example_VB.htm)

## See Also

- `IDrawingComponent.SetLineThickness`
- `IDrawingComponent.GetLineStyle`
- `IDrawingComponent.SetLineStyle`
- `IDrawingComponent.UseDocumentDefaults`
