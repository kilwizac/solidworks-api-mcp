---
type: method
interface: ISketchedBendFeatureData
member: SetCustomBendAllowance
returns: void
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [features, sketches]
---

# ISketchedBendFeatureData.SetCustomBendAllowance

Sets the custom bend allowance for this sketched bend.

## Signature

```csharp
void SetCustomBendAllowance(CustomBendAllowance PBendData)
```

## Parameters

- `PBendData` (CustomBendAllowance): Custom bend allowance

## Remarks

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0

## Examples

- [Set Custom Bend Deduction (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Set_Custom_Bend_Deduction_Example_VB.htm)

## See Also

- `ISketchedBendFeatureData.GetCustomBendAllowance`
- `ISketchedBendFeatureData.UseDefaultBendAllowance`
