---
type: method
interface: IGtol
member: GetAllAroundThisSide
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2018 SP0
categories: [dimensions]
---

# IGtol.GetAllAroundThisSide

Gets whether this GTol uses an All Around This Side leader.

## Signature

```csharp
System.Boolean GetAllAroundThisSide()
```

## Return Value

True if this GTol uses an All Around This Side leader, false if not

## Remarks

This property is valid only for bent, perpendicular, and multi-jog leaders. Call IGtol::GetLeaderAtIndex2 to determine which type of leader is set for this GTol.

Use:
- IGtol::IsAttached to determine whether this symbol is currently using a leader.
- IGtol::HasExtraLeader to determine whether this symbol is using a bent leader.
- IGtol::GetLeaderSide to determine where the leader is attached to the symbol.
- IGtol::SetLeader to set the characteristics of the leader on this symbol.

## Availability

SOLIDWORKS 2018 FCS, Revision Number 26.0

## See Also

- `IGtol.SetAllAroundThisSide`
- `IGtol.GetAllOverThisSide`
