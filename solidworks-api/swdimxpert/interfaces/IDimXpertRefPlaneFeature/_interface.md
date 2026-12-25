---
type: interface
interface: IDimXpertRefPlaneFeature
docset: swdimxpert
deprecated: false
since_version: 2026 SP2
categories: [features]
---

# IDimXpertRefPlaneFeature

Allows you to access specific information about DimXpert reference planes on the DimXpertManager tab of the Management Panel.

## Remarks

You can access more general DimXpert feature information using IDimXpertFeature.

## Availability

Listed as new in SOLIDWORKS 2026 SP2 by the release notes.

## Accessors

- `IDimXpertPart.GetFeatures`
- `IDimXpertPart.IGetFeatures`
- `IDimXpertPart.GetFeature`
- `IDimXpertCompoundClosedSlot3DFeature.GetPlaneFeatures`
- `IDimXpertCompoundNotchFeature.GetPlaneFeatures`
- `IDimXpertCompoundWidthFeature.GetPlaneFeatures`
- `IDimXpertIntersectCircleFeature.GetPlaneFeature`
- `IDimXpertIntersectLineFeature.GetPlaneFeatures`
- `IFeature.GetSpecificFeature2`
