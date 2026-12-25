---
type: property
interface: ICosmeticWeldBeadFeatureData
member: IntermittentWeld
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2013 SP0
categories: [features]
readonly: false
---

# ICosmeticWeldBeadFeatureData.IntermittentWeld

Gets or sets whether to enable intermittent weld properties.

## Signature

```csharp
System.Boolean IntermittentWeld {get; set;}
```

## Return Value

True to enable intermittent weld properties, false to not (see Remarks)

## Remarks

If this property is true, you can use the following properties:
- ICosmeticWeldBeadFeatureData::Gap
- ICosmeticWeldBeadFeatureData::GapOrPitch
- ICosmeticWeldBeadFeatureData::Pitch
- ICosmeticWeldBeadFeatureData::IntermittentWeldLength
- ICosmeticWeldBeadFeatureData::Staggered

## Availability

SOLIDWORKS 2013 SP0 and later

## Examples

- [ICosmeticWeldBeadFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SOLIDWORKS.Interop.sldworks~SOLIDWORKS.Interop.sldworks.ICosmeticWeldBeadFeatureData.html)
