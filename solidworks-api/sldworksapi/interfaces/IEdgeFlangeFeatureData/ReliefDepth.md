---
type: property
interface: IEdgeFlangeFeatureData
member: ReliefDepth
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2001 SP2
categories: [features, geometry]
readonly: false
---

# IEdgeFlangeFeatureData.ReliefDepth

Gets or sets the relief depth of the edge flange.

## Signature

```csharp
System.Double ReliefDepth {get; set;}
```

## Return Value

Depth of relief; default value is 0.0003683 m

## Remarks

This property is valid only if:
- IEdgeFlangeFeatureData::UseDefaultBendRelief is set to false,

- and -

- IEdgeFlangeFeatureData::UseReliefRatio is true.

- and -

- IEdgeFlangeFeatureData::AutoReliefType is set to swSheetMetalReliefTypes_e.:
  - swSheetMetalReliefObround

- or -

- swSheetMetalReliefRectangle.

## Availability

SOLIDWORKS 2201 SP2, Revision Number 9.2

## See Also

- `IEdgeFlangeFeatureData.ReliefRatio`
- `IEdgeFlangeFeatureData.ReliefTearType`
- `IEdgeFlangeFeatureData.ReliefWidth`
