---
type: method
interface: IGtol
member: SetAllOverThisSide
returns: void
docset: sldworksapi
deprecated: false
since_version: 2018 SP0
categories: [dimensions]
---

# IGtol.SetAllOverThisSide

Sets whether this Gtol uses an All Over This Side leader.

## Signature

```csharp
void SetAllOverThisSide(System.Boolean AllOverTS)
```

## Parameters

- `AllOverTS` (System.Boolean): True to use an All Over This Side leader, false to not

## Remarks

This property is valid only for bent, perpendicular, and multi-jog leaders.

Use:
- IGtol::IsAttached to determine whether this symbol is currently using a leader.
- IGtol::HasExtraLeader to determine whether this symbol is using a bent leader.
- IGtol::GetLeaderSide to determine where the leader is attached to the symbol.
- IGtol::SetLeader to set the characteristics of the leader on this symbol.

## Availability

SOLIDWORKS 2018 FCS, Revision Number 26.0

## Examples

- [Example on the help page of IGtol.SetAllOverThisSide](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IGtol~SetAllOverThisSide.html)

## See Also

- `IGtol.GetAllOverThisSide`
- `IGtol.SetAllAroundThisSide`
