---
type: property
interface: ISketchedBendFeatureData
member: UseGaugeTable
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2023 SP0
categories: [features, sketches]
readonly: false
---

# ISketchedBendFeatureData.UseGaugeTable

Gets or sets whether to use available bend radius values from a gauge table for this sketched bend.

## Signature

```csharp
System.Boolean UseGaugeTable {get; set;}
```

## Return Value

True to use available bend radius values from a gauge table, false to not

## Remarks

This property:
- is valid only if a gauge table is specified in a parent sheet metal feature (e.g., lofted bend, swept flange, base flange).
- is valid only if ISketchedBendFeatureData::UseDefaultBendRadius is set to false.
- is automatically set to false and cannot be changed if ISketchedBendFeatureData::UseDefaultBendRadius is set to true.
- must be set to false in order to set ISketchedBendFeatureData::BendRadius.

## Availability

SOLIDWORKS 2023 FCS, Revision Number 31

## Examples

- [Example on the help page of ISketchedBendFeatureData.UseGaugeTable](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.ISketchedBendFeatureData~UseGaugeTable.html)
