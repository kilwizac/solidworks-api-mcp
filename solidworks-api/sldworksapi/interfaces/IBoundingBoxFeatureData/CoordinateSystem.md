---
type: property
interface: IBoundingBoxFeatureData
member: CoordinateSystem
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2026 SP1
categories: [features]
readonly: false
---

# IBoundingBoxFeatureData.CoordinateSystem

Gets or sets the coordinate system reference for this bounding box feature.

## Signature

```csharp
System.Object CoordinateSystem {get; set;}
```

## Return Value

Feature

## Remarks

This property is valid only if IBoundingBoxFeatureData::ReferenceFaceOrPlane is set to swGlobalBoundingBoxFitOptions_e.swBoundingBoxType_CustomCoordSys.

Set this property and IBoundingBoxFeatureData::lwtaDirectionType to define a custom coordinate system for this rectangular or cylindrical bounding box feature.

## Availability

SOLIDWORKS 2026 SP01, Revision Number 34.1

## See Also

- `ICoordinateSystemFeatureData`
