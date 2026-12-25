---
type: property
interface: IBaseFlangeFeatureData
member: Thickness
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2001 SP2
categories: [features]
readonly: false
---

# IBaseFlangeFeatureData.Thickness

Gets or sets the thickness for this base flange feature.

## Signature

```csharp
System.Double Thickness {get; set;}
```

## Return Value

Value for thickness

## Remarks

This property is valid only when not creating the base flange on an existing sheet metal feature.

The setter of this property is valid only if IBaseFlangeFeatureData::OverrideDefaultSheetMetalParameters is true and IBaseFlangeFeatureData::UseMaterialSheetMetalParameters is false.

This property gets:
- Default thickness if IBaseFlangeFeatureData::OverrideDefaultSheetMetalParameters is false.

- Custom thickness if IBaseFlangeFeatureData::OverrideDefaultSheetMetalParameters is true.

## Availability

SOLIDWORKS 2001 SP2 and later

## Examples

- [IBaseFlangeFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IBaseFlangeFeatureData.html)

## See Also

- `IBaseFlangeFeatureData.ReverseThickness`
