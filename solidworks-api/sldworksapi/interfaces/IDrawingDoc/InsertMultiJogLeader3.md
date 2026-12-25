---
type: method
interface: IDrawingDoc
member: InsertMultiJogLeader3
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2006 SP0
categories: [core, drawings, ui]
---

# IDrawingDoc.InsertMultiJogLeader3

Inserts a multi-jog leader.

## Signature

```csharp
System.Object InsertMultiJogLeader3(System.Object Points, System.Int32 StartPointArrowStyle, System.Int32 EndPointArrowStyle)
```

## Parameters

- `Points` (System.Object): Array of points of size PointsCount
- `StartPointArrowStyle` (System.Int32): Starting point's arrowhead style as defined in swArrowStyle_e
- `EndPointArrowStyle` (System.Int32): Ending point's arrowhead style as defined in swArrowStyle_e

## Return Value

Newly created multi-jog leader

## Availability

SOLIDWORKS 2006 FCS, Revision Number 14.0

## See Also

- `IDrawingDoc.IInsertMultiJogLeader3`
