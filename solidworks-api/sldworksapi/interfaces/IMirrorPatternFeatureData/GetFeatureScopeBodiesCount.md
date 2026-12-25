---
type: method
interface: IMirrorPatternFeatureData
member: GetFeatureScopeBodiesCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2008 SP0
categories: [features]
---

# IMirrorPatternFeatureData.GetFeatureScopeBodiesCount

Gets the number of solid bodies affected by the mirror pattern feature in a multibody part.

## Signature

```csharp
System.Int32 GetFeatureScopeBodiesCount()
```

## Return Value

Number of solid bodies affected

## Remarks

Call this method before calling IMirrorPatternFeatureData::IGetFeatureScopeBodies to get the size of the array for that method.

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0

## See Also

- `IMirrorPatternFeatureData.ISetFeatureScopeBodies`
- `IMirrorPatternFeatureData.FeatureScope`
- `IMirrorPatternFeatureData.FeatureScopeBodies`
