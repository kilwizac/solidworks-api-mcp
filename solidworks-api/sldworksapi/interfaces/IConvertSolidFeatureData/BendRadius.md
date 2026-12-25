---
type: property
interface: IConvertSolidFeatureData
member: BendRadius
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2025 SP2
categories: [features]
readonly: false
---

# IConvertSolidFeatureData.BendRadius

Gets or sets the default radius for bends in this convert solid feature.

## Signature

```csharp
System.Double BendRadius {get; set;}
```

## Return Value

Bend radius

## Remarks

The setter of this property is valid only if IConvertSolidFeatureData::OverrideDefaultSheetMetalParameters is true.

## Availability

SOLIDWORKS 2025 SP02, Revision Number 33.2

## Examples

See the IConvertSolidFeatureData examples.
