---
type: property
interface: ISplitLineFeatureData
member: SingleDirection
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [features]
readonly: false
---

# ISplitLineFeatureData.SingleDirection

Gets or sets whether the projection split line is in a single direction.

## Signature

```csharp
System.Boolean SingleDirection {get; set;}
```

## Return Value

True if single direction, false if not

## Remarks

This property is valid only if ISplitLineFeatureData::GetType is set to swSplitLineFeatureType_e.swSplitLineFeatureType_Projection.

## Availability

SOLIDWORKS 2005 SP0 and later

## Examples

- [ISplitLineFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.ISplitLineFeatureData.html)

## See Also

- `ISplitLineFeatureData.PullDirectionBase`
- `ISplitLineFeatureData.PullDirectionType`
- `ISplitLineFeatureData.ReverseDirection`
- `ISplitLineFeatureData.SplitType`
