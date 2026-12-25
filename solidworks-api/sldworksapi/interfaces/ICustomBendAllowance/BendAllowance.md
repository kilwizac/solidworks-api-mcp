---
type: property
interface: ICustomBendAllowance
member: BendAllowance
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [features]
readonly: false
---

# ICustomBendAllowance.BendAllowance

Gets or sets the value of the bend allowance.

## Signature

```csharp
System.Double BendAllowance {get; set;}
```

## Return Value

Value (m) of the bend allowance

## Remarks

If using this property to set a value for the bend allowance, then the type of custom bend allowance is set to this type. However, the last ICustomBendAllowance property set also re-sets the type of bend allowance to its type.

See the ICustomBendAllowance Remarks.

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0

## Examples

See the ICustomBendAllowance examples.

See the IBaseFlangeFeatureData examples.

- [Change Bend Radius of Sketched Bend (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Change_Bend_Radius_of_Sketched_Bend_Example_VB.htm)
