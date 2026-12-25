---
type: method
interface: IDrawingDoc
member: ModifySurfaceFinishSymbol
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [core, drawings, ui]
---

# IDrawingDoc.ModifySurfaceFinishSymbol

Modifies the selected surface finish symbol.

## Signature

```csharp
System.Boolean ModifySurfaceFinishSymbol(System.Int32 SymType, System.Int32 LeaderType, System.Double LocX, System.Double LocY, System.Double LocZ, System.Int32 LaySymbol, System.Int32 ArrowType, System.String MachAllowance, System.String OtherVals, System.String ProdMethod, System.String SampleLen, System.String MaxRoughness, System.String MinRoughness, System.String RoughnessSpacing)
```

## Parameters

- `SymType` (System.Int32): Symbol type as defined in swSFSymType_e
- `LeaderType` (System.Int32): Leader type as defined in swLeaderStyle_e
- `LocX` (System.Double): X location for symbol
- `LocY` (System.Double): Y location for symbol
- `LocZ` (System.Double): Z location for symbol
- `LaySymbol` (System.Int32): Direction of lay as defined in swSFLaySym_e
- `ArrowType` (System.Int32): Arrowhead type as defined in swArrowStyle_e
- `MachAllowance` (System.String): Material removal allowance
- `OtherVals` (System.String): Other roughness values
- `ProdMethod` (System.String): Production method/treatment
- `SampleLen` (System.String): Sampling length
- `MaxRoughness` (System.String): Maximum roughness
- `MinRoughness` (System.String): Minimum roughness
- `RoughnessSpacing` (System.String): Roughness spacing

## See Also

- `IModelDocExtension.InsertSurfaceFinishSymbol3`
- `ISFSymbol`
