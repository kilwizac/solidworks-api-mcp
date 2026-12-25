---
type: interface
interface: IGroundPlaneFeatureData
docset: sldworksapi
deprecated: false
since_version: 2019 SP0
categories: [assemblies, features]
---

# IGroundPlaneFeatureData

Allows access to a ground plane feature.

## Remarks

Use this interface to insert a ground plane at each level of a plant assembly. Ground planes are used as reference geometry when inserting published assets at each level.

Call IAssemblyDoc::ActivateGroundPlane to activate the ground plane on the level where you want to insert a published asset; the asset's ground face snaps to the assembly's activated ground plane. Components with magnetic mates snap only to components that are also on the active ground plane.

Only one ground plane can be active at a given time in each assembly configuration.

See Large Assemblies > Facility Layout in the SOLIDWORKS Design user-interface help.

## Availability

Listed as new in SOLIDWORKS 2019 SP0 by the release notes.

## Examples

- [Create Ground Plane (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Ground_Plane_Example_CSharp.htm)
- [Example on the help page of IGroundPlaneFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IGroundPlaneFeatureData.html)

## Accessors

- `IFeature.GetDefinition`
- `IFeatureManager.CreateDefinition`
