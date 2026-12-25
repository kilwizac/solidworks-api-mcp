---
type: method
interface: IFeatureManager
member: InsertUntrimSurface
returns: Feature
docset: sldworksapi
deprecated: true
since_version: 2004 SP5
categories: [features]
---

# IFeatureManager.InsertUntrimSurface

Obsolete. Superseded by IFeatureManager::InsertUntrimSurface2.

## Signature

```csharp
Feature InsertUntrimSurface(System.Int32 FaceUntrimType, System.Int32 EdgeUntrimType, System.Double Distance, System.Boolean BMerge)
```

## Parameters

- `FaceUntrimType` (System.Int32): Untrim face as defined in swFaceUntrimType_e
- `EdgeUntrimType` (System.Int32): Untrim edge as defined in swEdgeUntrimType_e
- `Distance` (System.Double): Distance by which to untrim surface
- `BMerge` (System.Boolean): True to create a surface extension that merges with the original surface, false to create a new, separate surface body

## Return Value

Pointer to the IFeature object

## Remarks

You must preselect the face or the edges you want to untrim.

## Availability

SOLIDWORKS 2004 SP5, Revision Number 12.5

## See Also

- `ISurfaceExtendFeatureData`
