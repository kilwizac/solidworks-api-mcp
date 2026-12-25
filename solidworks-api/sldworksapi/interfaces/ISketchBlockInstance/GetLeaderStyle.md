---
type: method
interface: ISketchBlockInstance
member: GetLeaderStyle
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [sketches]
---

# ISketchBlockInstance.GetLeaderStyle

Gets the leader style of this block instance.

## Signature

```csharp
System.Int32 GetLeaderStyle()
```

## Return Value

Leader style as defined in swLeaderStyle_e

## Remarks

Use ISketchBlockInstance::SetLeader to set the leader style.

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0

## See Also

- `ISketchBlockInstance.GetLeaderPoints`
- `ISketchBlockInstance.IGetLeaderPoints`
