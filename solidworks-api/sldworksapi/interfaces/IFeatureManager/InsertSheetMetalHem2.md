---
type: method
interface: IFeatureManager
member: InsertSheetMetalHem2
returns: Feature
docset: sldworksapi
deprecated: false
since_version: 2011 SP3
categories: [features]
---

# IFeatureManager.InsertSheetMetalHem2

Inserts a hem of the specified relief type at the selected edges of the current sheet metal part.

## Signature

```csharp
Feature InsertSheetMetalHem2(System.Int32 Type, System.Int32 Position, System.Boolean Reverse, System.Double DLength, System.Double DGap, System.Double DAngle, System.Double DRad, System.Double DMiterGap, CustomBendAllowance PCBA, System.Boolean UseDefaultRelief, System.Int32 ReliefType, System.Int32 ReliefTearTypes, System.Boolean UseReliefRatio, System.Double ReliefRatio, System.Double ReliefWidth, System.Double ReliefDepth)
```

## Parameters

- `Type` (System.Int32): Type as defined in swHemTypes_e
- `Position` (System.Int32): Position as defined in swHemPositionTypes_e
- `Reverse` (System.Boolean): True reverses the direction, false does not
- `DLength` (System.Double): Hem length; valid only for open or closed hems
- `DGap` (System.Double): Gap distance; valid only for open hems
- `DAngle` (System.Double): Hem angle; valid only for tear-drop or rolled hems
- `DRad` (System.Double): Hem radius; valid only for tear-drop or rolled hems
- `DMiterGap` (System.Double): Hem miter gap
- `PCBA` (CustomBendAllowance):

  | If... | Then... |
  |---|---|
  | non-NULL | Pointer to ICustomBendAllowance object for which required values have been set |
  | NULL | Parent bend's bend allowance is used |
- `UseDefaultRelief` (System.Boolean): True to use the default relief, false to use the relief specified by ReliefType
- `ReliefType` (System.Int32): Type of relief as defined in swSheetMetalReliefTypes_e; valid only if UseDefaultRelief is false
- `ReliefTearTypes` (System.Int32):

  Type of relief tear as defined in swReliefTearTypes_e; valid only when:
  - UseDefaultRelief is false

  - and -

  - ReliefType is swSheetMetalReliefTypes_e.swSheetMetalReliefTear
- `UseReliefRatio` (System.Boolean):

  True to use ReliefRatio, false to use ReliefWidth/ReliefDepth; valid only when:
  - UseDefaultRelief is false

  - and -

  - ReliefType is either swSheetMetalReliefTypes_e.swSheetMetalReliefObround or swSheetMetalReliefTypes_e.swSheetMetalReliefRectangular
- `ReliefRatio` (System.Double):

  Relief ratio; valid only when:
  - UseDefaultRelief is false

  - and -

  - UseReliefRatio is true

  - and -

  - ReliefType is either swSheetMetalReliefTypes_e.swSheetMetalReliefObround or swSheetMetalReliefTypes_e.swSheetMetalReliefRectangular
- `ReliefWidth` (System.Double):

  Width of the relief; valid only when:
  - UseDefaultRelief is false

  - and -

  - UseReliefRatio is false

  - and -

  - ReliefType is either swSheetMetalReliefTypes_e.swSheetMetalReliefObround or swSheetMetalReliefTypes_e.swSheetMetalReliefRectangular
- `ReliefDepth` (System.Double):

  Depth of the relief; valid only when:
  - UseDefaultRelief is false

  - and -

  - UseReliefRatio is false

  - and -

  - ReliefType is either swSheetMetalReliefTypes_e.swSheetMetalReliefObround or swSheetMetalReliefTypes_e.swSheetMetalReliefRectangular

## Return Value

IFeature

## Remarks

Before calling this method:
1. Call IFeatureManager::CreateCustomBendAllowance to create an instance of ICustomBendAllowance.
2. Initialize the CustomBendAllowance object.
3. Assign PCBA to the initialized CustomBendAllowance object.
4. Select one or more edges in the sheet metal model to which to add the specified hem.

## Availability

SOLIDWORKS 2011 SP03, Revision Number 19.3

## Examples

- [Insert Sheet Metal Hem (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Sheet_Metal_Hem_Example_VB.htm)
- [Insert Sheet Metal Hem (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Sheet_Metal_Hem_Example_VBNET.htm)
- [Insert Sheet Metal Hem (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Sheet_Metal_Hem_Example_CSharp.htm)

## See Also

- `IHemFeatureData`
- `ISheetMetalFeatureData`
