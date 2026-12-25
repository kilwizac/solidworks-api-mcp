---
type: property
interface: IDrawingComponent
member: UseDocumentDefaults
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2012 SP0
categories: [drawings]
readonly: false
---

# IDrawingComponent.UseDocumentDefaults

Gets or sets whether to use the document default settings for the component's line fonts.

## Signature

```csharp
System.Boolean UseDocumentDefaults {get; set;}
```

## Return Value

True to use the document default settings for the component's line fonts, false to use the selected settings

## Availability

SOLIDWORKS 2012 FCS, Revision Number 20.0

## Examples

- [Get Components in Drawing View (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Components_in_Drawing_View_Example_CSharp.htm)
- [Get Components in Drawing View (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Components_in_Drawing_View_Example_VBNET.htm)
- [Get Components in Drawing View (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Components_in_Drawing_View_Example_VB.htm)

## See Also

- `IDrawingComponent.GetLineStyle`
- `IDrawingComponent.GetLineThickness`
- `IDrawingComponent.SetLineStyle`
- `IDrawingComponent.SetLineThickness`
