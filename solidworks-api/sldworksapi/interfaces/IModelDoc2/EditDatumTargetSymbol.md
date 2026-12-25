---
type: method
interface: IModelDoc2
member: EditDatumTargetSymbol
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [core, documents, ui]
---

# IModelDoc2.EditDatumTargetSymbol

Edits a datum target symbol.

## Signature

```csharp
System.Boolean EditDatumTargetSymbol(System.String Datum1, System.String Datum2, System.String Datum3, System.Int16 AreaStyle, System.Boolean AreaOutside, System.Double Value1, System.Double Value2, System.String ValueStr1, System.String ValueStr2, System.Boolean ArrowsSmart, System.Int16 ArrowStyle, System.Int16 LeaderLineStyle, System.Boolean LeaderBent, System.Boolean ShowArea, System.Boolean ShowSymbol)
```

## Parameters

- `Datum1` (System.String): Datum reference string 1
- `Datum2` (System.String): Datum reference string 2
- `Datum3` (System.String): Datum reference string 3
- `AreaStyle` (System.Int16): 0 = point, 1 = circle, 2 = rectangle
- `AreaOutside` (System.Boolean): True to display target area dimensions size outside, false otherwise
- `Value1` (System.Double): Numeric datum target area diameter or width
- `Value2` (System.Double): Numeric datum target area height
- `ValueStr1` (System.String): Value for datum target area diameter or width
- `ValueStr2` (System.String): Value for datum target area height
- `ArrowsSmart` (System.Boolean): True if you want smart arrows, false otherwise
- `ArrowStyle` (System.Int16): Arrow head style (for example, open, closed, and so on) as defined in swArrowStyle_e
- `LeaderLineStyle` (System.Int16): Leaderline type as defined in swLeaderStyle_e
- `LeaderBent` (System.Boolean): True if you want a bent leader line, false otherwise
- `ShowArea` (System.Boolean): True if you want to show the target area, false otherwise
- `ShowSymbol` (System.Boolean): True if you want to display the target symbol, false otherwise

## Return Value

True if datum target symbol is modified, false if not

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IModelDocExtension.InsertDatumTargetSymbol2`
- `IDatumTargetSym`
