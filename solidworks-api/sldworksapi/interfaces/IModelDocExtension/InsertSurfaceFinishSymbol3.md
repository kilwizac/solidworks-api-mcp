---
type: method
interface: IModelDocExtension
member: InsertSurfaceFinishSymbol3
returns: SFSymbol
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [core, ui]
---

# IModelDocExtension.InsertSurfaceFinishSymbol3

Creates a surface-finish symbol based on the last selection.

## Signature

```csharp
SFSymbol InsertSurfaceFinishSymbol3(System.Int32 SymType, System.Int32 LeaderType, System.Double LocX, System.Double LocY, System.Double LocZ, System.Int32 LaySymbol, System.Int32 ArrowType, System.String MachAllowance, System.String OtherVals, System.String ProdMethod, System.String SampleLen, System.String MaxRoughness, System.String MinRoughness, System.String RoughnessSpacing)
```

## Parameters

- `SymType` (System.Int32): Type of symbol as defined in swSFSymType_e
- `LeaderType` (System.Int32): Type of leader as defined in swLeaderStyle_e
- `LocX` (System.Double): x location for symbol
- `LocY` (System.Double): y location for symbol
- `LocZ` (System.Double): z location for symbol
- `LaySymbol` (System.Int32): Type of lay direction as defined in swSFLaySym_e
- `ArrowType` (System.Int32): Type of arrow head as defined in swArrowStyle_e
- `MachAllowance` (System.String): Material removal allowance
- `OtherVals` (System.String): Other roughness values
- `ProdMethod` (System.String): Production method and treatment
- `SampleLen` (System.String): Sampling length
- `MaxRoughness` (System.String): Maximum roughness
- `MinRoughness` (System.String): Minimum roughness
- `RoughnessSpacing` (System.String): Roughness spacing

## Return Value

Newly inserted surface finish symbol

## Remarks

The SOLIDWORKS Design software uses the location parameters for this method only if the surface finish symbol has a leader leaderType != swNO_LEADER.

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## Examples

- [Get Annotations Arrays (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Annotations_Array_Example_VB.htm)
- [Get Annotations Arrays (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Annotations_Arrays_Example_VBNET.htm)
- [Get Annotations Arrays (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Annotations_Arrays_Example_CSharp.htm)
