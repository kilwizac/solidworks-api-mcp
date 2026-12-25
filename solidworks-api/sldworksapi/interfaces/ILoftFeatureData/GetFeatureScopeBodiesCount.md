---
type: method
interface: ILoftFeatureData
member: GetFeatureScopeBodiesCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [features]
---

# ILoftFeatureData.GetFeatureScopeBodiesCount

Gets the number of solid bodies affected by the loft feature in a multibody part.

## Signature

```csharp
System.Int32 GetFeatureScopeBodiesCount()
```

## Return Value

Number of solid bodies affected by the loft feature in a multibody part

## Remarks

Call this method before calling ILoftFeatureData::IGetFeatureScopeBodies to determine the size of the array for that method.

If ILoftFeatureData::FeatureScope is false, then the return value will be 0.

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0

## See Also

- `ILoftFeatureData.ISetFeatureScopeBodies`
- `ILoftFeatureData.FeatureScopeBodies`
- `ILoftFeatureData.AutoSelect`
