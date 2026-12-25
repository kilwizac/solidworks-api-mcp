---
type: property
interface: IFillPatternFeatureData
member: PatternBodyArray
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2014 SP0
categories: [features, geometry]
readonly: false
---

# IFillPatternFeatureData.PatternBodyArray

Gets or sets the array of bodies to pattern in this fill pattern feature.

## Signature

```csharp
System.Object PatternBodyArray {get; set;}
```

## Return Value

Array of IBody2s to pattern

## Remarks

This property is valid only if IFillPatternFeatureData::PatternElement is swPatternElementSelection_e.swBodiesToPattern.

## Availability

SOLIDWORKS 2014 FCS, Revision Number 22.0
