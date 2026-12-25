---
type: property
interface: IBoundingBoxFeatureData
member: ReferenceFaceOrPlane
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2019 SP0
categories: [features, geometry]
readonly: false
---

# IBoundingBoxFeatureData.ReferenceFaceOrPlane

Gets or sets how to create the bounding box.

## Signature

```csharp
System.Int32 ReferenceFaceOrPlane {get; set;}
```

## Return Value

Fit type as defined in swGlobalBoundingBoxFitOptions_e

## Remarks

If this property is set to:
- swGlobalBoundingBoxFitOptions_e.swBoundingBoxType_CustomPlane, then select a face or plane using IModelDocExtension::SelectByRay with TypeWanted set to swSelectType_e.swSelFACES before calling this method.

- swGlobalBoundingBoxFitOptions_e.swBoundingBoxType_CustomCoordSys, then use IBoundingBoxFeatureData::CoordinateSystem to specify the reference coordinate system and use IBoundingBoxFeatureData::lwtaDirectionType to specify the length, width, thickness, or axis direction mapping with respect to the reference coordinate system.

## Availability

SOLIDWORKS 2019 SP0 and later

## Examples

- [IBoundingBoxFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IBoundingBoxFeatureData.html)

## See Also

- `IBoundingBoxFeatureData.PlanarEntity`
