---
type: method
interface: IFeatureManager
member: InsertCosmeticThread3
returns: Feature
docset: sldworksapi
deprecated: false
since_version: 2015 SP0
categories: [features]
---

# IFeatureManager.InsertCosmeticThread3

Inserts a cosmetic thread.

## Signature

```csharp
Feature InsertCosmeticThread3(System.Int32 Standard, System.String StandardType, System.String Size, System.Double Diameter, System.Int32 EndType, System.Double Depth, System.String Note)
```

## Parameters

- `Standard` (System.Int32): Thread standard as defined by swCosmeticStandardType_e
- `StandardType` (System.String): Thread type for Standard
- `Size` (System.String): Thread size for the specified Standard
- `Diameter` (System.Double): Thread diameter
- `EndType` (System.Int32): End condition as defined by swCosmeticEndConditions_e
- `Depth` (System.Double): Depth of the cosmetic thread; valid only for EndType = swCosmeticEndConditions_e.swEndConditionBlind or swCosmeticEndConditions_e.swEndConditionBlindUptoNext or swCosmeticEndConditions_e.swEndConditionBlind2Dia
- `Note` (System.String): Callout text to display in the drawing document

## Return Value

IFeature

## Availability

SOLIDWORKS 2015 FCS, Revision Number 23.0

## Examples

- [Traverse All Cosmetic Threads (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Traverse_All_Cosmetic_Threads_Example_VB.htm)
- [Traverse All Cosmetic Threads (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Traverse_All_Cosmetic_Threads_Example_VBNET.htm)
- [Traverse All Cosmetic Threads (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Traverse_All_Cosmetic_Threads_Example_CSharp.htm)

## See Also

- `ICosmeticThreadFeatureData`
