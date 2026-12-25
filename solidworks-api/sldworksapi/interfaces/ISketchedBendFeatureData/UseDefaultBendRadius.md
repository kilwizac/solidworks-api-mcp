---
type: property
interface: ISketchedBendFeatureData
member: UseDefaultBendRadius
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2001 SP2
categories: [features, sketches]
readonly: false
---

# ISketchedBendFeatureData.UseDefaultBendRadius

Gets or sets whether to use the default bend radius of this sketched bend.

## Signature

```csharp
System.Boolean UseDefaultBendRadius {get; set;}
```

## Return Value

True to use the default bend radius, false to specify another bend radius

## Remarks

This property takes precedence over ISketchedBendFeatureData::UseGaugeTable. If this property is set to true, then ISketchedBendFeatureData::UseGaugeTable is set to false and cannot be changed.

## Availability

SOLIDWORKS 2001 SP2, Revision Number 9.2

## Examples

See ISketchedBendFeatureData examples.

- [Change Bend Radius of Sketched Bend (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Change_Bend_Radius_of_Sketched_Bend_Example_VB.htm)

## See Also

- `ISketchedBendFeatureData.BendRadius`
