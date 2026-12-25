---
type: method
interface: IFeatureManager
member: InsertSheetMetalBaseFlange
returns: Feature
docset: sldworksapi
deprecated: true
since_version: 2003 SP0
categories: [features]
---

# IFeatureManager.InsertSheetMetalBaseFlange

Obsolete. Superseded by IFeatureManager::InsertSheetMetalBaseFlange2.

## Signature

```csharp
Feature InsertSheetMetalBaseFlange(System.Double Thickness, System.Boolean ThickenDir, System.Double Radius, System.Double ExtrudeDist1, System.Double ExtrudeDist2, System.Boolean FlipExtruDir, System.Int32 EndCondition1, System.Int32 EndCondition2, System.Int32 DirToUse, CustomBendAllowance PCBA, System.Boolean UseDefaultRelief, System.Int32 ReliefType, System.Double ReliefWidth, System.Double ReliefDepth, System.Double ReliefRatio, System.Boolean UseReliefRatio)
```

## Parameters

- `Thickness` (System.Double): Wall thickness of the sheet metal feature
- `ThickenDir` (System.Boolean): Direction to thicken the sheet metal
- `Radius` (System.Double): Global bend radius to insert at the corners
- `ExtrudeDist1` (System.Double): Distance of the sheet metal extrusion for the Direction 1
- `ExtrudeDist2` (System.Double): Distance of the sheet metal extrusion for the Direction 2
- `FlipExtruDir` (System.Boolean): True to reverse the direction of the extrude, false to not
- `EndCondition1` (System.Int32): End condition for first extrude distance
- `EndCondition2` (System.Int32): End condition for second extrude distance
- `DirToUse` (System.Int32): End condition type as defined in swEndConditions_e
- `PCBA` (CustomBendAllowance): Pointer to the custom bend allowance object
- `UseDefaultRelief` (System.Boolean): True to use the default relief, false to not
- `ReliefType` (System.Int32): Relief type as defined in swSheetMetalReliefTypes_e
- `ReliefWidth` (System.Double): Width of the relief
- `ReliefDepth` (System.Double): Depth of the relief
- `ReliefRatio` (System.Double): Value for the relief ratio
- `UseReliefRatio` (System.Boolean): True to use the relief ratio, false to not

## Return Value

Pointer to the IFeature object

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0

## See Also

- `IBaseFlangeFeatureData`
- `ISheetMetalFeatureData`
