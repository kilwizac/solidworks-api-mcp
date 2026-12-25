---
type: interface
interface: IMateFeatureData
docset: sldworksapi
deprecated: false
since_version: 2018 SP0
categories: [assemblies, features]
---

# IMateFeatureData

Allows access to mate feature data.

## Remarks

This interface is the base interface for the following mate-specific interfaces:
- IAngleMateFeatureData
- ICamFollowerMateFeatureData
- ICoincidentMateFeatureData
- IConcentricMateFeatureData
- IDistanceMateFeatureData
- IGearMateFeatureData
- IHingeMateFeatureData
- ILinearCouplerMateFeatureData
- ILockMateFeatureData
- IParallelMateFeatureData
- IPerpendicularMateFeatureData
- IProfileCenterMateFeatureData
- IRackPinionMateFeatureData
- IScrewMateFeatureData
- ISlotMateFeatureData
- ISymmetricMateFeatureData
- ITangentMateFeatureData
- IUniversalJointMateFeatureData
- IWidthMateFeatureData

To create a mate, see the IAssemblyDoc::CreateMate remarks.

## Availability

Listed as new in SOLIDWORKS 2018 SP0 by the release notes.

## Examples

See the interfaces listed in Remarks for mate-specific examples.

## Accessors

- `IAssemblyDoc.CreateMateData`
- `IFeature.GetDefinition`
- `IFeature.IGetDefinition`
