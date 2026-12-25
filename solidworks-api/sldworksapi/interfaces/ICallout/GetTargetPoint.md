---
type: method
interface: ICallout
member: GetTargetPoint
returns: void
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [ui]
---

# ICallout.GetTargetPoint

Gets the target point for the specified row in this callout.

## Signature

```csharp
void GetTargetPoint(System.Int32 RowID, out System.Double XPos, out System.Double YPos, out System.Double ZPos)
```

## Parameters

- `RowID` (System.Int32): Row in callout
- `XPos` (System.Double): x coordinate of target point
- `YPos` (System.Double): y coordinate of target point
- `ZPos` (System.Double): z coordinate of target point

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15

## See Also

- `ICallout.SetTargetPoint`
- `ICallout.UpdatePosition`
