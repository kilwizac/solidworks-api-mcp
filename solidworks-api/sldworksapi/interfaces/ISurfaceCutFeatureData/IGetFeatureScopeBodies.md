---
type: method
interface: ISurfaceCutFeatureData
member: IGetFeatureScopeBodies
returns: Body2
docset: sldworksapi
deprecated: false
since_version: 2013 SP1
categories: [features]
---

# ISurfaceCutFeatureData.IGetFeatureScopeBodies

Gets the solid bodies that the surface-cut feature affects in a multibody part.

## Signature

```csharp
Body2 IGetFeatureScopeBodies(System.Int32 Count)
```

## Parameters

- `Count` (System.Int32): Number of solid bodies to affect

## Return Value

- in-process, unmanaged C++: Pointer to an array of solid bodies of size Count
- VBA, VB.NET, C#, and C++/CLI: Not supported

See In-process Methods for details about this type of method.

## Remarks

To access this interface, you must declare it as SurfCutFeatureData or ISurfCutFeatureData.

Before calling this method, call ISurfaceCutFeatureData::GetFeatureScopeBodiesCount to get Count.

## Availability

SOLIDWORKS 2013 SP1, Revision Number 21.1

## See Also

- `ISurfaceCutFeatureData.ISetFeatureScopeBodies`
- `ISurfaceCutFeatureData.AutoSelect`
- `ISurfaceCutFeatureData.FeatureScope`
- `ISurfaceCutFeatureData.FeatureScopeBodies`
