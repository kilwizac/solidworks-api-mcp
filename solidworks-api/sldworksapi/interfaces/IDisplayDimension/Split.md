---
type: property
interface: IDisplayDimension
member: Split
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2014 SP0
categories: [dimensions]
readonly: false
---

# IDisplayDimension.Split

Gets or sets whether to split a dual dimension above and below an unbroken dimension line (also called a leader).

## Signature

```csharp
System.Boolean Split {get; set;}
```

## Return Value

True to split a dual dimension above and below an unbroken dimension line, false to not

## Availability

SOLIDWORKS 2014 SP0 and later

## Examples

- [Get Chamfer Display Dimension (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Chamfer_Display_Dimension_Example_CSharp.htm)
- [Get Chamfer Display Dimension (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Chamfer_Display_Dimension_Example_VBNET.htm)
- [Get Chamfer Display Dimension (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Chamfer_Display_Dimension_Example_VB.htm)

## See Also

- `IDisplayDimension.GetUseDocDual`
- `IDisplayDimension.SetDual`
