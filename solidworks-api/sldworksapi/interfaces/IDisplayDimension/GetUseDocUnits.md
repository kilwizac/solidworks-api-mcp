---
type: method
interface: IDisplayDimension
member: GetUseDocUnits
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 1999
categories: [dimensions]
---

# IDisplayDimension.GetUseDocUnits

Gets whether this display dimension uses the document default setting for units.

## Signature

```csharp
System.Boolean GetUseDocUnits()
```

## Return Value

True if this display dimension uses the document setting, false if it uses the local display dimension setting

## Remarks

The unit display settings of a display dimension are controlled by a value stored in one of two places: on the owning document or on the individual display dimension. This method determines whether this display dimension uses the default document setting for units.

Use IDisplayDimension::SetUnits to set this value.

## Availability

SOLIDWORKS 99, datecode 1999207

## Examples

- [Get Chamfer Display Dimension (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Chamfer_Display_Dimension_Example_CSharp.htm)
- [Get Chamfer Display Dimension (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Chamfer_Display_Dimension_Example_VBNET.htm)
- [Get Chamfer Display Dimension (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Chamfer_Display_Dimension_Example_VB.htm)

## See Also

- `IDisplayDimension.GetUnits`
