---
type: property
interface: ICosmeticWeldBeadFeatureData
member: Pitch
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2013 SP0
categories: [features]
readonly: false
---

# ICosmeticWeldBeadFeatureData.Pitch

Gets or sets the pitch of intermittent weld beads.

## Signature

```csharp
System.Double Pitch {get; set;}
```

## Return Value

Pitch of intermittent weld beads (see Remarks)

## Remarks

This property is valid only if ICosmeticWeldBeadFeatureData::GapOrPitch is false and ICosmeticWeldBeadFeatureData::IntermittentWeld is true.

Pitch is the length from the center of one weld bead to the center of the next weld bead.

## Availability

SOLIDWORKS 2013 SP0 and later

## Examples

- [ICosmeticWeldBeadFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SOLIDWORKS.Interop.sldworks~SOLIDWORKS.Interop.sldworks.ICosmeticWeldBeadFeatureData.html)
