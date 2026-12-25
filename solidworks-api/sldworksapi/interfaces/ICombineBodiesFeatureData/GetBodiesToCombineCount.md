---
type: method
interface: ICombineBodiesFeatureData
member: GetBodiesToCombineCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [features]
---

# ICombineBodiesFeatureData.GetBodiesToCombineCount

Gets the number of bodies to combine.

## Signature

```csharp
System.Int32 GetBodiesToCombineCount()
```

## Return Value

Number of bodies to combine

## Remarks

Call this method before calling ICombineBodiesFeatureData::IGetBodiesToCombine to determine the size of the array for that method.

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13

## See Also

- `ICombineBodiesFeatureData.ISetBodiesToCombine`
- `ICombineBodiesFeatureData.BodiesToCombine`
