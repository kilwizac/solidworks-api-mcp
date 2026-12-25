---
type: property
interface: IDrawingComponent
member: Style
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [drawings]
readonly: false
---

# IDrawingComponent.Style

Gets or sets the style for the line for this component in this drawing view.

## Signature

```csharp
System.Int32 Style {get; set;}
```

## Return Value

Line style as defined in swLineStyles_e

## Remarks

Use IDrawingComponent::LayerOverride to determine whether or not this component is
currently using its default layer line style.

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.0

## Examples

- [Get Components' Properties in Drawing View (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Components_Properties_in_Drawing_View_Example_VB.htm)

## See Also

- `IDrawingComponent.Layer`
- `IDrawingComponent.Width`
