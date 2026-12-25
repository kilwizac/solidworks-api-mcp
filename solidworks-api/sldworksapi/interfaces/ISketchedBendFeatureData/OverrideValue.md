---
type: property
interface: ISketchedBendFeatureData
member: OverrideValue
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2023 SP0
categories: [features, sketches]
readonly: true
---

# ISketchedBendFeatureData.OverrideValue

Gets whether the bend angle of this sketched bend is overridden by a custom bend angle.

## Signature

```csharp
System.Boolean OverrideValue {get;}
```

## Return Value

True if the bend angle is overridden by a custom bend angle, false if the bend angle is from a gauge table

## Remarks

This property:
- is valid only when a sheet metal gauge table has been selected for a parent sheet metal feature (e.g., lofted bend, swept flange, or base flange).
- cannot be set. Rather, it is calculated from the bend angle value. If the bend angle is in the gauge table, then this property is set to false. If the bend angle is not in the gauge table, then it is considered a custom value, and this property is set to true.

## Availability

SOLIDWORKS 2023 FCS, Revision Number 31

## Examples

- [Example on the help page of ISketchedBendFeatureData.OverrideValue](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.ISketchedBendFeatureData~OverrideValue.html)

## See Also

- `ISketchedBendFeatureData.BendAngle`
