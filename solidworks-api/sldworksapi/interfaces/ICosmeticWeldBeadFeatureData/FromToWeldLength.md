---
type: property
interface: ICosmeticWeldBeadFeatureData
member: FromToWeldLength
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2013 SP0
categories: [features]
readonly: false
---

# ICosmeticWeldBeadFeatureData.FromToWeldLength

Gets or sets the length of the weld.

## Signature

```csharp
System.Double FromToWeldLength {get; set;}
```

## Return Value

Length of this weld (see Remarks)

## Remarks

This property is valid only if ICosmeticWeldBeadFeatureData::FromToLength is true.

The length of the weld is the distance from ICosmeticWeldBeadFeatureData::FromToStartPoint.

## Availability

SOLIDWORKS 2013 FCS, Revision Number 21.0

## Examples

See ICosmeticWeldBeadFeatureData examples.

## See Also

- `ICosmeticWeldBeadFeatureData.FromToReverse`
