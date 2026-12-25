---
type: property
interface: ISplitLineFeatureData
member: PullDirectionBase
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [features]
readonly: false
---

# ISplitLineFeatureData.PullDirectionBase

Gets or sets the entity indicating the direction of pull of this split line feature.

## Signature

```csharp
System.Object PullDirectionBase {get; set;}
```

## Return Value

Entity indicating the direction of pull: axis, edge, face, or plane

## Remarks

This property is only valid when ISplitLineFeatureData::GetType is set to swSplitLineFeatureType_e.swSplitLineFeatureType_Draft.

After calling this property, call ISplitLineFeatureData::PullDirectionType to determine the type of entity.

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## See Also

- `ISplitLineFeatureData.ReverseDirection`
- `ISplitLineFeatureData.SingleDirection`
- `ISplitLineFeatureData.SplitType`
