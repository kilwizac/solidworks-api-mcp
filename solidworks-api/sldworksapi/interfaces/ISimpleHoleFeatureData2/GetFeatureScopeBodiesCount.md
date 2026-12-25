---
type: method
interface: ISimpleHoleFeatureData2
member: GetFeatureScopeBodiesCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [features]
---

# ISimpleHoleFeatureData2.GetFeatureScopeBodiesCount

Gets the number of solid bodies affected by the simple hole feature in a multibody part.

## Signature

```csharp
System.Int32 GetFeatureScopeBodiesCount()
```

## Return Value

Number of solid bodies affected

## Remarks

Call this method before calling ISimpleHoleData2::IGetFeatureScopeBodies to get the size of the array for that method.

If ISimpleHoleFeatureData2::FeatureScope is false, then count is 0.

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.0

## See Also

- `ISimpleHoleFeatureData2.ISetFeatureScopeBodies`
- `ISimpleHoleFeatureData2.FeatureScopeBodies`
- `ISimpleHoleFeatureData2.AutoSelect`
