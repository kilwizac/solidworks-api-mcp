---
type: method
interface: IFeatureManager
member: IInsertSheetMetalEdgeFlange2
returns: Feature
docset: sldworksapi
deprecated: true
since_version: 2007 SP0
categories: [features, geometry]
---

# IFeatureManager.IInsertSheetMetalEdgeFlange2

Obsolete. Superseded by IFeatureManager::CreateDefinition and IFeatureManager::CreateFeature.

## Signature

```csharp
Feature IInsertSheetMetalEdgeFlange2(System.Int32 EdgeCount, ref Edge FlangeEdges, System.Int32 SketchFeatCount, ref Feature SketchFeat, System.Int32 BooleanOptions, System.Double FlangeAngle, System.Double FlangeRadius, System.Int32 BendPosition, System.Double FlangeOffsetDist, System.Int32 ReliefType, System.Double FlangeReliefRatio, System.Double FlangeReliefWidth, System.Double FlangeReliefDepth, System.Int32 FlangeSharpType, CustomBendAllowance CustomBendAllowance)
```

## Parameters

- `EdgeCount` (System.Int32): Number of edges for the flange
- `FlangeEdges` (Edge): Array of edge to which to apply a flange
- `SketchFeatCount` (System.Int32): Number of sketches for the flange
- `SketchFeat` (Feature): Array of sketch features to use for the flange
- `BooleanOptions` (System.Int32): Flange options as defined by swInsertEdgeFlangeOptions_e
- `FlangeAngle` (System.Double): Flange angle
- `FlangeRadius` (System.Double): Bend radius
- `BendPosition` (System.Int32): Flange bend position as defined by swFlangePositionTypes_e
- `FlangeOffsetDist` (System.Double): Length of flange
- `ReliefType` (System.Int32): Relief type as defined by swSheetMetalReliefTypes_e
- `FlangeReliefRatio` (System.Double): Relief ratio
- `FlangeReliefWidth` (System.Double): Relief width
- `FlangeReliefDepth` (System.Double): Relief depth
- `FlangeSharpType` (System.Int32): Flange virtual sharp type as defined by swFlangeDimTypes_e
- `CustomBendAllowance` (CustomBendAllowance):

  | If... | Then... |
  |---|---|
  | non-NULL | Pointer to ICustomBendAllowance object for which required values have been set |
  | NULL | Parent bend's bend allowance is used |

## Return Value

Pointer to the IFeature object

## Remarks

Before calling this method, call IModelDoc2::IInsertSketchForEdgeFlange and create a profile for the flange. After creating the profile, call this method to create the flange.

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0

## See Also

- `IModelDoc2.InsertSheetMetalEdgeFlange`
- `IEdgeFlangeFeatureData`
