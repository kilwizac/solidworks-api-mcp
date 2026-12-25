---
type: method
interface: IFeatureManager
member: InsertUntrimSurface2
returns: Feature
docset: sldworksapi
deprecated: false
since_version: 2024 SP0
categories: [features]
---

# IFeatureManager.InsertUntrimSurface2

Extends a surface along its natural boundaries or fills interior surface holes, optionally trimming outside these boundaries or holes.

## Signature

```csharp
Feature InsertUntrimSurface2(System.Int32 FaceUntrimType, System.Int32 EdgeUntrimType, System.Double Distance, System.Boolean BMerge, System.Boolean BTrimOppositeSide)
```

## Parameters

- `FaceUntrimType` (System.Int32): Untrim face edge type as defined by swFaceUntrimType_e; valid only if a face is selected
- `EdgeUntrimType` (System.Int32): Connect endpoints or extend edges as defined by swEdgeUntrimType_e; valid only of one or more edges are selected
- `Distance` (System.Double): Distance by which to untrim the surface
- `BMerge` (System.Boolean): True to create a surface extension that merges with the original surface, false to create a new, separate surface body
- `BTrimOppositeSide` (System.Boolean): True to remove the surface outside the selected surface edges or interior surface holes, false to not; valid only if BMerge is false

## Return Value

Pointer to the IFeature object

## Remarks

This method:
- is valid only for surface parts.
- requires preselection of the face or edges you want to untrim.

For learn more about Untrim Surfaces, see the SOLIDWORKS Help > Parts and Features > Features > Surfaces > Surface Controls > Untrim Surface topic.

## Availability

SOLIDWORKS 2024 FCS, Revision Number 32

## Examples

- [Example on the help page of IFeatureManager.InsertUntrimSurface2](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IFeatureManager~InsertUntrimSurface2.html)

## See Also

- `ISurfaceExtendFeatureData`
