---
type: method
interface: IGtol
member: SetAllOver
returns: void
docset: sldworksapi
deprecated: false
since_version: 2026 SP2
categories: [dimensions]
---

# IGtol.SetAllOver

Sets whether this Gtol uses an All Over leader.

## Signature

```csharp
void SetAllOver(System.Boolean AllOver)
```

## Parameters

- `AllOver` (System.Boolean): True to use an All Over leader, false to not

## Remarks

This property is valid only for bent, perpendicular, and multi-jog leaders.

Use:
- IGtol::IsAttached to determine whether this symbol is currently using a leader.
- IGtol::HasExtraLeader to determine whether this symbol is using a bent leader.
- IGtol::GetLeaderSide to determine where the leader is attached to the symbol.
- IGtol::SetLeader to set the characteristics of the leader on this symbol.

## Availability

SOLIDWORKS 2026 SP2, Revision Number 34.2

## See Also

- `IGtol.GetAllOver`
- `IGtol.SetAllAroundThisSide`
- `IGtol.SetAllOverThisSide`
