---
type: property
interface: IDisplayDimension
member: ShowLowerParenthesis
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2014 SP0
categories: [dimensions]
readonly: false
---

# IDisplayDimension.ShowLowerParenthesis

Gets or sets whether to enclose the text below the dimension line of the display dimension in parentheses.

## Signature

```csharp
System.Boolean ShowLowerParenthesis {get; set;}
```

## Return Value

True to enclose the text below the dimension line of the display dimension in parentheses, false to not

## Availability

SOLIDWORKS 2014 FCS, Revision Number 22.0

## Examples

- [Get Chamfer Display Dimension (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Chamfer_Display_Dimension_Example_CSharp.htm)
- [Get Chamfer Display Dimension (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Chamfer_Display_Dimension_Example_VBNET.htm)
- [Get Chamfer Display Dimension (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Chamfer_Display_Dimension_Example_VB.htm)

## See Also

- `IDisplayDimension.GetLowerText`
- `IDisplayDimension.SetLowerText`
- `IDisplayDimension.ShowParenthesis`
