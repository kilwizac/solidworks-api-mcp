---
type: method
interface: IFeatureManager
member: InsertMoldPartingSurface
returns: Feature
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [features]
---

# IFeatureManager.InsertMoldPartingSurface

Inserts a mold parting surface feature.

## Signature

```csharp
Feature InsertMoldPartingSurface(System.Int32 Radiate, System.Boolean ReverseAlignment, System.Boolean ReverseOffset, System.Double OffsetDistance, System.Double Angle, System.Int32 Smooth, System.Double SmoothDistance, System.Boolean Knit)
```

## Parameters

- `Radiate` (System.Int32): Radiate mold parting surface as defined by swPartingSurfaceMoldParmType_e
- `ReverseAlignment` (System.Boolean): True to reverse alignment, false to not; only available when radiate set to swPartingSurfaceMoldParmNormal and a parting line does not yet exist (see Remarks)
- `ReverseOffset` (System.Boolean): True to reverse offset direction, false to not
- `OffsetDistance` (System.Double): True to reverse offset direction, false to not
- `Angle` (System.Double): Angle of mold parting surface; only available when radiate set to either swPartingSurfaceMoldParmTangent or swPartingSurfaceMoldParmNormal
- `Smooth` (System.Int32): Smooth mold parting surface as defined by swPartingSurfaceSmoothingType_e
- `SmoothDistance` (System.Double): Distance to smooth mold parting surface; only available when smooth set to swPartingSurfaceSmooth
- `Knit` (System.Boolean): True to knit all surfaces, false to not

## Return Value

Pointer to IFeature object

## Remarks

f a parting line feature does not yet exist in the model, you must first select the direction of pull and the edges for the parting line using IModelDocExtension::SelectByID2. For example, a face (direction of pull) has a mark of 1 and edges (parting lines) a mark of 4.

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.0

## See Also

- `IPartingSurfaceFeatureData`
- `IFeatureManager.InsertMoldCoreCavitySolids`
- `IFeatureManager.InsertMoldPartingLine`
- `IFeatureManager.InsertMoldShutOffSurface`
