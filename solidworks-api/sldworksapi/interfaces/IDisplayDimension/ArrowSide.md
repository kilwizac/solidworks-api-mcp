---
type: property
interface: IDisplayDimension
member: ArrowSide
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [dimensions]
readonly: false
---

# IDisplayDimension.ArrowSide

Gets or sets the position of the dimension arrows.

## Signature

```csharp
System.Int32 ArrowSide {get; set;}
```

## Return Value

Dimension arrow side state as defined in swDimensionArrowsSide_e

## Remarks

By specifying one of the following values in the Dimension Arrow Side state, the location of the dimension arrow with respect to the extension lines can be controlled. Valid values are listed in the swDimensionArrowsSide_e enumeration.

The graphics of the drawing change when you change this property. After you finish changing the drawing, use IModelDoc2::WindowRedraw to regenerate the drawing and display your changes.

## Examples

- [Get Dimension Values in Drawing (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Dimension_Values_in_Drawing_Example_VB.htm)
- [Get Display Dimension Properties (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Display_Dimension_Properties_Example_VB.htm)

## See Also

- `IDisplayDimension.GetSecondArrow`
- `IDisplayDimension.GetUseDocSecondArrow`
- `IDisplayDimension.SetSecondArrow`
