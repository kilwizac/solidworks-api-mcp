---
type: property
interface: ICalloutLengthVariable
member: Precision
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2016 SP0
categories: [dimensions]
readonly: false
---

# ICalloutLengthVariable.Precision

Gets or sets number of digits after the decimal point to display the primary precision value for a length variable in a hole callout.

## Signature

```csharp
System.Int32 Precision {get; set;}
```

## Return Value

Number of digits after the decimal point to display the primary precision value

## Remarks

Call IDisplayDimension::SetPrecision3 to set the dual precision value for a display dimension for a hole callout.

## Availability

SOLIDWORKS 2016 FCS, Revision Number 24.0

## Examples

- [Get and Set Hole Callout Variables (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_and_Set_Hole_Callout_Variables_Example_CSharp.htm)
- [Get and Set Hole Callout Variables (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_and_Set_Hole_Callout_Variables_Example_VBNET.htm)
- [Get and Set Hole Callout Variables (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_and_Set_Hole_Callout_Variables_Example_VB.htm)

## See Also

- `ICalloutLengthVariable.TolerancePrecision`
