---
type: property
interface: ICosmeticWeldBeadFeatureData
member: GapOrPitch
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2013 SP0
categories: [features]
readonly: false
---

# ICosmeticWeldBeadFeatureData.GapOrPitch

Gets or sets whether to use gap or pitch spacing for intermittent weld beads.

## Signature

```csharp
System.Boolean GapOrPitch {get; set;}
```

## Return Value

True to use gap spacing, false to use pitch spacing (see Remarks)

## Remarks

This property is valid only if ICosmeticWeldBeadFeatureData::IntermittentWeld is true.

| If this property is... | Then to get and set the gap between the weld beads, call... |
|---|---|
| True | ICosmeticWeldBeadFeatureData::Gap |
| False | ICosmeticWeldBeadFeatureData::Pitch |

## Availability

SOLIDWORKS 2013 FCS, Revision Number 21.0

## Examples

See ICosmeticWeldBeadFeatureData examples.

## See Also

- `ICosmeticWeldBeadFeatureData.IntermittentWeldLength`
- `ICosmeticWeldBeadFeatureData.Staggered`
