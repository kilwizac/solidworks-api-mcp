---
type: property
interface: IBoundingBoxFeatureData
member: PlanarEntity
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2019 SP0
categories: [features]
readonly: false
---

# IBoundingBoxFeatureData.PlanarEntity

Gets or sets the reference face or plane for this bounding box feature.

## Signature

```csharp
System.Object PlanarEntity {get; set;}
```

## Return Value

Planar face or plane

## Remarks

This property is valid only if IBoundingBoxFeatureData::ReferenceFaceOrPlane is set to swGlobalBoundingBoxFitOptions_e.swBoundingBoxType_CustomPlane.

## Availability

SOLIDWORKS 2019 SP0 and later

## Examples

- [IBoundingBoxFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IBoundingBoxFeatureData.html)
