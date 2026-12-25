---
type: method
interface: IRevolveFeatureData2
member: GetFeatureScopeBodiesCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [features]
---

# IRevolveFeatureData2.GetFeatureScopeBodiesCount

Gets the number of solid bodies affected by the revolve feature in a multibody part.

## Signature

```csharp
System.Int32 GetFeatureScopeBodiesCount()
```

## Return Value

Number of solid bodies affected

## Remarks

Call this method before calling IRevolveFeatureData2::IGetFeatureScopeBodies to get the size of the array for that method.

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0

## See Also

- `IRevolveFeatureData2.ISetFeatureScopeBodies`
- `IRevolveFeatureData2.FeatureScope`
- `IRevolveFeatureData2.FeatureScopeBodies`
- `IRevolveFeatureData2.AutoSelect`
