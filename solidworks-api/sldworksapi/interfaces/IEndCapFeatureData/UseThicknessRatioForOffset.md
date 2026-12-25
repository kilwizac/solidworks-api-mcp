---
type: property
interface: IEndCapFeatureData
member: UseThicknessRatioForOffset
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [features]
readonly: false
---

# IEndCapFeatureData.UseThicknessRatioForOffset

Gets or sets whether a ratio of the thickness is used to specify the offset for this end-cap feature.

## Signature

```csharp
System.Boolean UseThicknessRatioForOffset {get; set;}
```

## Return Value

True to use a ratio of the thickness, false to not

## Remarks

| If this property is set to... | Then you can use... |
|---|---|
| True | IEndCapFeatureData::ThicknessRatioForOffset to set the offset distance of the end cap as a ratio of the thickness of the structural member being capped. |
| False | IEndCapFeatureData::OffsetDistance to set the offset distance for this end-cap feature. |

## Availability

SOLIDWORKS 2005 SP0 and later

## Examples

- [IEndCapFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SOLIDWORKS.Interop.sldworks~SOLIDWORKS.Interop.sldworks.IEndCapFeatureData.html)

## See Also

- `IEndCapFeatureData.Thickness`
