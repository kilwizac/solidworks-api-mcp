---
type: property
interface: ICosmeticWeldBeadFeatureData
member: Staggered
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2013 SP0
categories: [features]
readonly: false
---

# ICosmeticWeldBeadFeatureData.Staggered

Gets or sets whether to alternate the positioning of the weld beads on both sides of the weld body.

## Signature

```csharp
System.Boolean Staggered {get; set;}
```

## Return Value

True to alternate positioning of the weld beads, false to not (see Remarks)

## Remarks

This property is valid only if ICosmeticWeldBeadFeatureData::Side = swCosmeticWeldBeadSide_e.swCosmeticWeldBeadSide_BothSides and ICosmeticWeldBeadFeatureData::IntermittentWeld is true.

## Availability

SOLIDWORKS 2013 SP0 and later

## Examples

- [ICosmeticWeldBeadFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SOLIDWORKS.Interop.sldworks~SOLIDWORKS.Interop.sldworks.ICosmeticWeldBeadFeatureData.html)
