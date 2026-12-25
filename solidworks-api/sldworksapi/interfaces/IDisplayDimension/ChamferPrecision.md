---
type: property
interface: IDisplayDimension
member: ChamferPrecision
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2011 SP0
categories: [dimensions]
readonly: false
---

# IDisplayDimension.ChamferPrecision

Gets or sets the precision of the length and angle values in a chamfer display dimension.

## Signature

```csharp
System.Int32 ChamferPrecision(System.Int32 Index) {get; set;}
```

## Parameters

- `Index` (System.Int32): 0 for length, 1 for angle

## Return Value

Number of decimal places to display for the value at the specified index

## Availability

SOLIDWORKS 2011 FCS, Revision Number 19.0

## Examples

- [Get Chamfer Display Dimension (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Chamfer_Display_Dimension_Example_CSharp.htm)
- [Get Chamfer Display Dimension (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Chamfer_Display_Dimension_Example_VBNET.htm)
- [Get Chamfer Display Dimension (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Chamfer_Display_Dimension_Example_VB.htm)

## See Also

- `IDisplayDimension.GetChamferUnits`
