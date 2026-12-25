---
type: property
interface: ICosmeticWeldBeadFeatureData
member: FromToStartPoint
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2013 SP0
categories: [features]
readonly: false
---

# ICosmeticWeldBeadFeatureData.FromToStartPoint

Gets or sets the position of the first weld bead with respect to the end of the selected face or edge.

## Signature

```csharp
System.Double FromToStartPoint {get; set;}
```

## Return Value

Position of the first weld bead (see Remarks)

## Remarks

This property is valid only if ICosmeticWeldBeadFeatureData::FromToLength is true.

## Availability

SOLIDWORKS 2013 FCS, Revision Number 21.0

## Examples

See ICosmeticWeldBeadFeatureData examples.

## See Also

- `ICosmeticWeldBeadFeatureData.FromToReverse`
- `ICosmeticWeldBeadFeatureData.FromToWeldLength`
