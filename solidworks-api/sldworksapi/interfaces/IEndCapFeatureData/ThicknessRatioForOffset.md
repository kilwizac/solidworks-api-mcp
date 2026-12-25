---
type: property
interface: IEndCapFeatureData
member: ThicknessRatioForOffset
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [features]
readonly: false
---

# IEndCapFeatureData.ThicknessRatioForOffset

Gets or sets the offset distance of the end cap as a ratio of the thickness of the structural member being capped.

## Signature

```csharp
System.Double ThicknessRatioForOffset {get; set;}
```

## Return Value

Ratio of the thickness

## Remarks

IEndCapFeatureData::UseThicknessRatioForOffset must be set to true for this property to have an effect.

## Availability

SOLIDWORKS 2005 SP0 and later

## Examples

- [IEndCapFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SOLIDWORKS.Interop.sldworks~SOLIDWORKS.Interop.sldworks.IEndCapFeatureData.html)

## See Also

- `IEndCapFeatureData.Thickness`
