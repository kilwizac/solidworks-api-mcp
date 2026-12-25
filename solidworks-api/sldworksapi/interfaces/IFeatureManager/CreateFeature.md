---
type: method
interface: IFeatureManager
member: CreateFeature
returns: Feature
docset: sldworksapi
deprecated: false
since_version: 2006 SP0
categories: [features]
---

# IFeatureManager.CreateFeature

Creates the specified feature.

## Signature

```csharp
Feature CreateFeature(System.Object FeatureData)
```

## Parameters

- `FeatureData` (System.Object): thread, sweep, library, library form tool (see Remarks), tab/slot, bounding box, ground plane, mirror components, projection curve, sheet metal normal cut, sheet metal swept flange, sheet metal gusset, sheet metal edge flange, convert solid to sheet metal (see Remarks), simple fillet/chamfer, belt/chain, sheet metal base flange, sheet metal corner relief, sheet metal sketched bend, mate controller, or a pattern-specific feature data object (see Remarks)

## Return Value

IFeature

## Remarks

Before calling this method to create ConvertSolid and Library form tool features, ensure that the Sheet Metal tab is visible on the CommandManager toolbar.

Use:
- IFeature::GetErrorCode2 to get any errors that occurred during the creation of the feature.
- IFeatureManager::GetCreateFeatureErrors to get any errors that occurred during the creation of a Mate Controller feature.

For additional information, see:
- Library Features and LibraryFeatureData Objects
- Pattern Features and their Feature Data Objects
- Sweep Features and SweepFeatureData Objects
- Thread Features and ThreadFeatureData Objects

## Availability

SOLIDWORKS 2006 FCS, Revision Number 14.0

## Examples

See examples for:

IBaseFlangeFeatureData

IBeltChainFeatureData

ICornerReliefFeatureData

IEdgeFlangeFeatureData

IMateControllerFeatureData

IMirrorComponentFeatureData

IPartialEdgeFilletData

ISimpleFilletFeatureData2

ISketchedBendFeatureData

ISMGussetFeatureData

ISweptFlangeFeatureData

ITabAndSlotFeatureData

- [Create a Thread Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_a_Thread_Feature_Example_VB.htm)
- [Create a Thread Feature (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_a_Thread_Feature_Example_VBNET.htm)
- [Create a Thread Feature (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_a_Thread_Feature_Example_CSharp.htm)

## See Also

- `IFeature.GetDefinition`
- `IFeatureManager.CreateDefinition`
- `ILibraryFeatureData.Initialize`
- `IThreadFeatureData.InitializeThreadData`
- `ISimpleFilletFeatureData2.Initialize`
- `IBaseFlangeFeatureData.Initialize`
- `ICornerReliefFeatureData.Initialize`
- `IMateControllerFeatureData.Initialize`
- `IConvertSolidFeatureData.Initialize`
