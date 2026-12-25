---
type: method
interface: IModelDocExtension
member: InsertDatumTargetSymbol3
returns: DatumTargetSym
docset: sldworksapi
deprecated: false
since_version: 2018 SP0
categories: [core, ui]
---

# IModelDocExtension.InsertDatumTargetSymbol3

Creates a datum target symbol.

## Signature

```csharp
DatumTargetSym InsertDatumTargetSymbol3(System.String Datum1, System.String Datum2, System.String Datum3, System.Int32 AreaStyle, System.Boolean AreaOutside, System.Double Value1, System.Double Value2, System.String ValueStr1, System.String ValueStr2, System.Boolean ArrowsSmart, System.Int32 ArrowStyle, System.Int32 LeaderLineStyle, System.Boolean LeaderBent, System.Boolean ShowArea, System.Boolean ShowSymbol, System.Int32 MoveableDatumStyle)
```

## Parameters

- `Datum1` (System.String): Datum reference string 1
- `Datum2` (System.String): Datum reference string 2
- `Datum3` (System.String): Datum reference string 3
- `AreaStyle` (System.Int32):

  - 0 = point
  - 1 = circle
  - 2 = rectangle
- `AreaOutside` (System.Boolean): True to display the target area outside, false to not
- `Value1` (System.Double): Numeric datum target area diameter or width
- `Value2` (System.Double): Numeric datum target area height
- `ValueStr1` (System.String): Value for datum target area diameter or width
- `ValueStr2` (System.String): Value for datum target area height
- `ArrowsSmart` (System.Boolean): True to use smart arrows, false to not
- `ArrowStyle` (System.Int32): Arrowhead style as defined by swArrowStyle_e
- `LeaderLineStyle` (System.Int32): Leaderline style as defined by swLeaderStyle_e
- `LeaderBent` (System.Boolean): True to create a bent leader line, false to not
- `ShowArea` (System.Boolean): True to show the target area, false to not
- `ShowSymbol` (System.Boolean): True to display the target symbol, false to not
- `MoveableDatumStyle` (System.Int32): Moveable datum target symbol style as defined in swMoveableDatumStyle_e

## Return Value

Datum target symbol

## Availability

SOLIDWORKS 2018 FCS, Revision Number 26.0

## Examples

- [Insert and Modify Datum Target Symbol (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_and_Modify_Datum_Target_Symbol_Example_VB.htm)
- [Insert and Modify Datum Target Symbol (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_and_Modify_Datum_Target_Symbol_Example_VBNET.htm)
- [Insert and Modify Datum Target Symbol (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_and_Modify_Datum_Target_Symbol_Example_CSharp.htm)
