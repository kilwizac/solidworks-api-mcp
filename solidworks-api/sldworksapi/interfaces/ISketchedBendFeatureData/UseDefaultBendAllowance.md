---
type: property
interface: ISketchedBendFeatureData
member: UseDefaultBendAllowance
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [features, sketches]
readonly: false
---

# ISketchedBendFeatureData.UseDefaultBendAllowance

Gets or sets whether to use the default bend allowance for this sketched bend.

## Signature

```csharp
System.Boolean UseDefaultBendAllowance {get; set;}
```

## Return Value

True uses the default bend allowance, false does not

## Availability

SOLIDWORKS 2003 SP0 and later

## Examples

- [ISketchedBendFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SOLIDWORKS.Interop.sldworks~SOLIDWORKS.Interop.sldworks.ISketchedBendFeatureData.html)
- [Change Bend Radius of Sketched Bend (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Change_Bend_Radius_of_Sketched_Bend_Example_VB.htm)
- [Set Custom Bend Deduction (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Set_Custom_Bend_Deduction_Example_VB.htm)

## See Also

- `ISketchedBendFeatureData.GetCustomBendAllowance`
- `ISketchedBendFeatureData.SetCustomBendAllowance`
