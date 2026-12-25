---
type: method
interface: ISurfaceCutFeatureData
member: ISetFeatureScopeBodies
returns: void
docset: sldworksapi
deprecated: false
since_version: 2013 SP1
categories: [features]
---

# ISurfaceCutFeatureData.ISetFeatureScopeBodies

Sets the solid bodies that this surface-cut feature affects in a multibody part.

## Signature

```csharp
void ISetFeatureScopeBodies(System.Int32 Count, ref Body2 BodyArr)
```

## Parameters

- `Count` (System.Int32): Number of solid bodies to affect
- `BodyArr` (Body2): Array of solid bodies of size Count

## Remarks

To access this interface, you must declare it as SurfCutFeatureData or ISurfCutFeatureData.

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2013 SP1, Revision Number 21.1

## See Also

- `ISurfaceCutFeatureData.GetFeatureScopeBodiesCount`
- `ISurfaceCutFeatureData.IGetFeatureScopeBodies`
- `ISurfaceCutFeatureData.AutoSelect`
- `ISurfaceCutFeatureData.FeatureScope`
- `ISurfaceCutFeatureData.FeatureScopeBodies`
