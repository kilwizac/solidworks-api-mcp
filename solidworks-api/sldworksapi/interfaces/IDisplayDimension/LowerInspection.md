---
type: property
interface: IDisplayDimension
member: LowerInspection
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2014 SP0
categories: [dimensions]
readonly: false
---

# IDisplayDimension.LowerInspection

Gets or sets whether a display dimension below the dimension line is displayed as an inspection dimension.

## Signature

```csharp
System.Boolean LowerInspection {get; set;}
```

## Return Value

True if the display dimension below the dimension is displayed as an inspection dimension, false if not

## Remarks

An inspection dimension is contained within an oval.

## Availability

SOLIDWORKS 2014 FCS, Revision Number 22.0

## Examples

- [Get Chamfer Display Dimension (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Chamfer_Display_Dimension_Example_CSharp.htm)
- [Get Chamfer Display Dimension (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Chamfer_Display_Dimension_Example_VBNET.htm)
- [Get Chamfer Display Dimension (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Chamfer_Display_Dimension_Example_VB.htm)

## See Also

- `IDisplayDimension.GetLowerText`
- `IDisplayDimension.SetLowerText`
- `IDisplayDimension.Inspection`
