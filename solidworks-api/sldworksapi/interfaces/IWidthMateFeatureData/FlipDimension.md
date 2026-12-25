---
type: property
interface: IWidthMateFeatureData
member: FlipDimension
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2018 SP0
categories: [assemblies, dimensions, features]
readonly: false
---

# IWidthMateFeatureData.FlipDimension

Gets or sets whether to move entities to opposite sides of the dimension of this width mate.

## Signature

```csharp
System.Boolean FlipDimension {get; set;}
```

## Return Value

True to flip the dimension, false to not (see Remarks)

## Remarks

This property is valid only if IWidthMateFeatureData::ConstraintType is set to swMateWidthOptions_e.swMateWidth_Dimension or swMateWidth_Percent.

## Availability

SOLIDWORKS 2018 FCS, Revision Number 26.0
