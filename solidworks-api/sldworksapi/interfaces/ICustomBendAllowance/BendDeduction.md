---
type: property
interface: ICustomBendAllowance
member: BendDeduction
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [features]
readonly: false
---

# ICustomBendAllowance.BendDeduction

Gets or sets the value of the bend deduction.

## Signature

```csharp
System.Double BendDeduction {get; set;}
```

## Return Value

Value of the bend deduction

## Remarks

If using this property to set a value for the bend deduction, then the type of custom bend allowance is set to this type. However, the last ICustomBendAllowance property called to set a value also re-sets the type of custom bend allowance to its type.

See the ICustomBendAllowance Remarks.

## Availability

SOLIDWORKS 2003 SP0 and later

## Examples

- [ICustomBendAllowance](https://help.solidworks.com/2026/english/api/sldworksapi/SOLIDWORKS.Interop.sldworks~SOLIDWORKS.Interop.sldworks.ICustomBendAllowance.html)
- [Change Bend Radius of Sketched Bend (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Change_Bend_Radius_of_Sketched_Bend_Example_VB.htm)
