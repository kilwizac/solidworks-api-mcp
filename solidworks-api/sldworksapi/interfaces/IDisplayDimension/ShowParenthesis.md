---
type: property
interface: IDisplayDimension
member: ShowParenthesis
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [dimensions]
readonly: false
---

# IDisplayDimension.ShowParenthesis

Gets or sets whether to enclose the text above the dimension line of the display dimension in parentheses.

## Signature

```csharp
System.Boolean ShowParenthesis {get; set;}
```

## Return Value

True to enclose the text above the dimension line of the display dimension in parentheses, false to not

## Remarks

After using this property, use IModelDoc2::GraphicsRedraw2 to redraw the graphics window to see your changes.

## Examples

- [Get Display Dimension Properties (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Display_Dimension_Properties_Example_VB.htm)

## See Also

- `IDisplayDimension.SetText`
- `IDisplayDimension.GetText`
- `IDisplayDimension.ShowLowerParenthesis`
