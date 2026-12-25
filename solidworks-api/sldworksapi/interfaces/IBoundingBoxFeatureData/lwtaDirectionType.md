---
type: property
interface: IBoundingBoxFeatureData
member: lwtaDirectionType
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2026 SP1
categories: [features]
readonly: false
---

# IBoundingBoxFeatureData.lwtaDirectionType

Gets or sets the length, width, or thickness direction with respect to a specified coordinate system of the rectangular bounding box feature. Gets or sets the axis direction with respect to a specified coordinate system of the cylindrical bounding box feature.

## Signature

```csharp
System.Int32 lwtaDirectionType {get; set;}
```

## Return Value

Direction mapping as defined by swGlobalBBoxLWTADirectionType_e

## Remarks

This property is valid only if IBoundingBoxFeatureData::ReferenceFaceOrPlane is set to swGlobalBoundingBoxFitOptions_e.swBoundingBoxType_CustomCoordSys.

Set this property and IBoundingBoxFeatureData::CoordinateSystem to define a custom coordinate system for this rectangular or cylindrical bounding box feature.

## Availability

SOLIDWORKS 2026 SP01, Revision Number 34.1
