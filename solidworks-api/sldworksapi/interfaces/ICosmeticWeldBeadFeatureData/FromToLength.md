---
type: property
interface: ICosmeticWeldBeadFeatureData
member: FromToLength
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2013 SP0
categories: [features]
readonly: false
---

# ICosmeticWeldBeadFeatureData.FromToLength

Gets or sets whether to enable the from/to length properties.

## Signature

```csharp
System.Boolean FromToLength {get; set;}
```

## Return Value

True to enable the from/to length properties, false to not (see Remarks)

## Remarks

This property is valid only if:
- ICosmeticWeldBeadFeatureData::TangentPropagation is true

- or -

- ICosmeticWeldBeadFeatureData::Side is either swCosmeticWeldBeadSide_e.swCosmeticWeldBeadSide_Selection or swCosmeticWeldBeadSide_e.swCosmeticWeldBeadSide_BothSides.

If this property is true, you can use the following properties:
- ICosmeticWeldBeadFeatureData::FromToStartPoint
- ICosmeticWeldBeadFeatureData::FromToReverse
- ICosmeticWeldBeadFeatureData::FromToWeldLength

## Availability

SOLIDWORKS 2013 SP0 and later

## Examples

- [ICosmeticWeldBeadFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SOLIDWORKS.Interop.sldworks~SOLIDWORKS.Interop.sldworks.ICosmeticWeldBeadFeatureData.html)
