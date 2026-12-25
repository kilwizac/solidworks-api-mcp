---
type: method
interface: IDisplayDimension
member: SupplementaryAngle
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2016 SP3
categories: [dimensions]
---

# IDisplayDimension.SupplementaryAngle

Changes the angle in the selected angular dimension to its supplementary angle.

## Signature

```csharp
System.Boolean SupplementaryAngle()
```

## Return Value

True if the angle in the selected angular dimension changes to its supplementary angle, false if not

## Remarks

| If the angle in the selected angular dimension is... | Then the supplementary angle is its... |
|---|---|
| >180 degrees (i.e., exterior) | Interior angle |
| <180 degrees (i.e., interior) | Exterior angle |

## Availability

SOLIDWORKS 2016 SP3, Revision Number 24.3

## Examples

- [Change Angle to Supplementary Angle (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Change_Angle_to_Supplementary_Angle_Example_CSharp.htm)
- [Change Angle to Supplementary Angle (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Change_Angle_to_Supplementary_Angle_Example_VBNET.htm)
- [Change Angle to Supplementary Angle (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Change_Angle_to_Supplementary_Angle_Example_VB.htm)

## See Also

- `IModelDocExtension.AddDimension`
- `IModelDoc2.AddDimension2`
