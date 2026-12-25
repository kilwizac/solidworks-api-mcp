---
type: property
interface: ICustomBendAllowance
member: Type
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [features]
readonly: false
---

# ICustomBendAllowance.Type

Gets or sets the bend allowance type.

## Signature

```csharp
System.Int32 Type {get; set;}
```

## Return Value

Bend allowance type as defined in swBendAllowanceTypes_e

## Remarks

After setting ICustomBendAllowance::BendAllowance, ICustomBendAllowance::BendDeduction, ICustomBendAllowance::BendTableFile, ICustomBendAllowance::BendCalculationTableFile, and ICustomBendAllowance::KFactor use this property to set the value for the type. If you do not set this property last, the ICustomBendAllowance property set last automatically overrides any previously set custom bend allowance type.

See the ICustomBendAllowance Remarks.

See Accessing Selections that Define Features for additional details on using this property.

## Availability

SOLIDWORKS 2003 SP0 and later

## Examples

- [ICustomBendAllowance](https://help.solidworks.com/2026/english/api/sldworksapi/SOLIDWORKS.Interop.sldworks~SOLIDWORKS.Interop.sldworks.ICustomBendAllowance.html)
- [IBaseFlangeFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IBaseFlangeFeatureData.html)
- [Change Bend Radius of Sketch Bend (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Change_Bend_Radius_of_Sketched_Bend_Example_VB.htm)
- [Set Custom Bend Deduction (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Set_Custom_Bend_Deduction_Example_VB.htm)
- [Set Custom Bend Deduction (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Set_Custom_Bend_Deduction_Example_VBNET.htm)
- [Set Custom Bend Deduction (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Set_Custom_Bend_Deduction_Example_CSharp.htm)
