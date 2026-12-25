---
type: method
interface: ISketchBlockInstance
member: SetLeader
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [sketches]
---

# ISketchBlockInstance.SetLeader

Sets the leader style for this block instance.

## Signature

```csharp
System.Boolean SetLeader(System.Int32 LeaderStyle, System.Int32 ArrowHeadStyle)
```

## Parameters

- `LeaderStyle` (System.Int32): Leader style as defined in swLeaderStyle_e
- `ArrowHeadStyle` (System.Int32): Arrowhead style as defined in swArrowStyle_e

## Return Value

True if the leader style is set, false if not

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0

## See Also

- `ISketchBlockInstance.GetArrowHeadStyle`
- `ISketchBlockInstance.GetLeaderPoints`
- `ISketchBlockInstance.GetLeaderStyle`
- `ISketchBlockInstance.IGetLeaderPoints`
