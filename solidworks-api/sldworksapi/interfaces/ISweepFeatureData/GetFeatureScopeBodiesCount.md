---
type: method
interface: ISweepFeatureData
member: GetFeatureScopeBodiesCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [features]
---

# ISweepFeatureData.GetFeatureScopeBodiesCount

Gets the number of solid bodies affected by the sweep feature in a multibody part.

## Signature

```csharp
System.Int32 GetFeatureScopeBodiesCount()
```

## Return Value

Number of solid bodies affected, -1 if not valid

## Remarks

Call this method before calling ISweepFeatureData::IGetFeatureScopeBodies to get the size of the array for that method.

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2003 SP0 and later

## Examples

- [ISweepFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.ISweepFeatureData.html)

## See Also

- `ISweepFeatureData.ISetFeatureScopeBodies`
- `ISweepFeatureData.FeatureScope`
- `ISweepFeatureData.FeatureScopeBodies`
- `ISweepFeatureData.AutoSelect`
