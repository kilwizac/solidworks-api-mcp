---
type: method
interface: IDrawingDoc
member: IInsertMultiJogLeader3
returns: MultiJogLeader
docset: sldworksapi
deprecated: false
since_version: 2006 SP0
categories: [core, drawings, ui]
---

# IDrawingDoc.IInsertMultiJogLeader3

Inserts a multi-jog leader.

## Signature

```csharp
MultiJogLeader IInsertMultiJogLeader3(System.Int32 PointsCount, ref MathPoint Points, System.Int32 StartPointArrowStyle, System.Int32 EndPointArrowStyle)
```

## Parameters

- `PointsCount` (System.Int32): Number of points
- `Points` (MathPoint): Array of points of size PointsCount
- `StartPointArrowStyle` (System.Int32): Starting point's arrowhead style as defined in swArrowStyle_e
- `EndPointArrowStyle` (System.Int32): Ending point's arrowhead style as defined in swArrowStyle_e

## Return Value

Pointer to the newly created multi-jog leader

## Availability

SOLIDWORKS 2006 FCS, Revision Number 14.0

## See Also

- `IDrawingDoc.InsertMultiJogLeader3`
