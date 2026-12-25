---
type: property
interface: ICosmeticWeldBeadFeatureData
member: FromToReverse
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2013 SP0
categories: [features]
readonly: false
---

# ICosmeticWeldBeadFeatureData.FromToReverse

Gets or sets whether to start the weld from the opposite end.

## Signature

```csharp
System.Boolean FromToReverse {get; set;}
```

## Return Value

True if the weld starts at the end opposite to ICosmeticWeldBeadFeatureData::FromToStartPoint, false if not (see Remarks)

## Remarks

This property is valid only if ICosmeticWeldBeadFeatureData::FromToLength is true.

## Availability

SOLIDWORKS 2013 FCS, Revision Number 21.0

## Examples

See ICosmeticWeldBeadFeatureData examples.

## See Also

- `ICosmeticWeldBeadFeatureData.FromToStartPoint`
- `ICosmeticWeldBeadFeatureData.FromToWeldLength`
