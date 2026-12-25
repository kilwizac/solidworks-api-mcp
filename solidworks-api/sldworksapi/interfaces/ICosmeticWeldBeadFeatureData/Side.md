---
type: property
interface: ICosmeticWeldBeadFeatureData
member: Side
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2013 SP0
categories: [features]
readonly: false
---

# ICosmeticWeldBeadFeatureData.Side

Gets or sets how the weld bead is applied to selected faces or edges.

## Signature

```csharp
System.Int32 Side {get; set;}
```

## Return Value

Weld bead configuration as defined in swCosmeticWeldBeadSide_e

## Remarks

This property is valid only if ICosmeticWeldBeadFeatureData::TangentPropagation is false.

## Availability

SOLIDWORKS 2013 SP0 and later

## Examples

- [ICosmeticWeldBeadFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SOLIDWORKS.Interop.sldworks~SOLIDWORKS.Interop.sldworks.ICosmeticWeldBeadFeatureData.html)
