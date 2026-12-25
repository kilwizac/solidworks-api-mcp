---
type: property
interface: IDrawingComponent
member: Width
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [drawings]
readonly: false
---

# IDrawingComponent.Width

Gets or sets the width of the line for this component for this drawing view.

## Signature

```csharp
System.Int32 Width {get; set;}
```

## Return Value

Line width as defined in swLineWeights_e

## Remarks

Use IDrawingComponent::LayerOverride to determine if this component is using its default
layer line width.

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.0

## Examples

- [Get Components' Properties in Drawing View (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Components_Properties_in_Drawing_View_Example_VB.htm)

## See Also

- `IDrawingComponent.Style`
- `IDrawingComponent.Layer`
