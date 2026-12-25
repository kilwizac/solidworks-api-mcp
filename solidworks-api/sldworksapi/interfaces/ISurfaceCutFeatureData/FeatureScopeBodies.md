---
type: property
interface: ISurfaceCutFeatureData
member: FeatureScopeBodies
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2013 SP1
categories: [features]
readonly: false
---

# ISurfaceCutFeatureData.FeatureScopeBodies

Gets or sets the solid bodies that the surface-cut feature affects in a multibody part.

## Signature

```csharp
System.Object FeatureScopeBodies {get; set;}
```

## Return Value

Array of solid bodies that the surface-cut feature affects

## Remarks

To access this interface, you must declare it as SurfCutFeatureData or ISurfCutFeatureData.

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2013 SP1, Revision Number 21.1

## See Also

- `ISurfaceCutFeatureData.GetFeatureScopeBodiesCount`
- `ISurfaceCutFeatureData.IGetFeatureScopeBodies`
- `ISurfaceCutFeatureData.ISetFeatureScopeBodies`
- `ISurfaceCutFeatureData.AutoSelect`
- `ISurfaceCutFeatureData.FeatureScope`
