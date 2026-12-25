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

SOLIDWORKS 2005 FCS, Revision Number 13.0

## Examples

See the IEndCapFeatureData examples.

## See Also

- `IEndCapFeatureData.Thickness`
