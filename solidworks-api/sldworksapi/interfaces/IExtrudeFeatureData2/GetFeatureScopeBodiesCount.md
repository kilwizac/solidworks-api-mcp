---
type: method
interface: IExtrudeFeatureData2
member: GetFeatureScopeBodiesCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [features]
---

# IExtrudeFeatureData2.GetFeatureScopeBodiesCount

Gets the number of solid bodies affected by the extrude feature in a multibody part.

## Signature

```csharp
System.Int32 GetFeatureScopeBodiesCount()
```

## Return Value

Number of solid bodies affected

## Remarks

Call this method before calling IExtrudeFeatureData2::IGetFeatureScopeBodies.

If IExtrudeFeatureData2::FeatureScope is false, then count will be 0.

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0

## See Also

- `IExtrudeFeatureData2.AutoSelect`
- `IExtrudeFeatureData2.FeatureScopeBodies`
- `IExtrudeFeatureData2.ISetFeatureScopeBodies`
