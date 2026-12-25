---
type: property
interface: ICosmeticWeldBeadFeatureData
member: Gap
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2013 SP0
categories: [features]
readonly: false
---

# ICosmeticWeldBeadFeatureData.Gap

Gets or sets the gap between intermittent weld beads.

## Signature

```csharp
System.Double Gap {get; set;}
```

## Return Value

Gap between intermittent weld beads (see Remarks)

## Remarks

This property is valid only if ICosmeticWeldBeadFeatureData::GapOrPitch is true and ICosmeticWeldBeadFeatureData::IntermittentWeld is true.

## Availability

SOLIDWORKS 2013 FCS, Revision Number 21.0

## Examples

See ICosmeticWeldBeadFeatureData examples.
