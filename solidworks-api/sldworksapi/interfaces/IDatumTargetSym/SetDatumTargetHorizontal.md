---
type: method
interface: IDatumTargetSym
member: SetDatumTargetHorizontal
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2018 SP0
categories: [dimensions]
---

# IDatumTargetSym.SetDatumTargetHorizontal

Sets this datum target to moveable horizontal.

## Signature

```csharp
System.Boolean SetDatumTargetHorizontal(System.Int32 MoveableDatumDirection, System.Boolean LockLeader, System.Double LockLeaderAngle)
```

## Parameters

- `MoveableDatumDirection` (System.Int32): Moveable datum direction as defined in swMoveableDatumDirection_e
- `LockLeader` (System.Boolean): True to lock the leader, false to not
- `LockLeaderAngle` (System.Double): Angle of locked leader; valid only if LockLeader is set to true

## Return Value

True if this datum target is successfully set, false if not

## Availability

SOLIDWORKS 2018 FCS, Revision Number 26.0

## See Also

- `IDatumTargetSym.SetDatumTargetNotMoveable`
- `IDatumTargetSym.SetDatumTargetRotational`
