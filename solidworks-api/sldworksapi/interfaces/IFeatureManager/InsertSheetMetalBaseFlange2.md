---
type: method
interface: IFeatureManager
member: InsertSheetMetalBaseFlange2
returns: Feature
docset: sldworksapi
deprecated: true
since_version: 2010 SP0
categories: [features]
---

# IFeatureManager.InsertSheetMetalBaseFlange2

Obsolete. Superseded by IFeatureManager::CreateDefinition and IFeatureManager::CreateFeature.

## Signature

```csharp
Feature InsertSheetMetalBaseFlange2(System.Double Thickness, System.Boolean ThickenDir, System.Double Radius, System.Double ExtrudeDist1, System.Double ExtrudeDist2, System.Boolean FlipExtruDir, System.Int32 EndCondition1, System.Int32 EndCondition2, System.Int32 DirToUse, CustomBendAllowance PCBA, System.Boolean UseDefaultRelief, System.Int32 ReliefType, System.Double ReliefWidth, System.Double ReliefDepth, System.Double ReliefRatio, System.Boolean UseReliefRatio, System.Boolean Merge, System.Boolean UseFeatScope, System.Boolean UseAutoSelect)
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
- `Merge` (System.Boolean): True to connect bodies into a single sheet metal body; false to not
- `UseFeatScope` (System.Boolean): True to use selected bodies, false to use all bodies
- `UseAutoSelect` (System.Boolean): True to auto select bodies (see Remarks)

## Return Value

IFeature

## Remarks

When UseAutoSelect is set to false and bodies are selected using IModelDocExtension::SelectByID2 or other select methods, use selection mark 8 for the bodies.

## Availability

SOLIDWORKS 2010 FCS, Revision Number 18.0

## Examples

- [Insert Sheet Metal Base Flange (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Sheet_Metal_Base_Flange_Example_VB.htm)
- [Insert Sheet Metal Base Flange (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Sheet_Metal_Base_Flange_Example_VBNET.htm)
- [Insert Sheet Metal Base Flange (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Sheet_Metal_Base_Flange_Example_CSharp.htm)

## See Also

- `IBaseFlangeFeatureData`
- `ISheetMetalFeatureData`
