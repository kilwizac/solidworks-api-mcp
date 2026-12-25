---
type: method
interface: IThickenFeatureData
member: GetFeatureScopeBodiesCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [features]
---

# IThickenFeatureData.GetFeatureScopeBodiesCount

Gets the number of solid bodies affected by the thicken feature in a multibody part.

## Signature

```csharp
System.Int32 GetFeatureScopeBodiesCount()
```

## Return Value

Number of solid bodies affected by the thicken feature

## Remarks

COM users must call this method before calling the IThickenFeatureData::IGetFeatureScopeBodies method.

If IThickenFeatureData::FeatureScope is false, then count is 0.

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0

## See Also

- `IThickenFeatureData.ISetFeatureScopeBodies`
- `IThickenFeatureData.FeatureScopeBodies`
- `IThickenFeatureData.AutoSelect`
