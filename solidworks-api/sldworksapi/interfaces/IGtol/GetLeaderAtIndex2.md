---
type: method
interface: IGtol
member: GetLeaderAtIndex2
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2004 SP2
categories: [dimensions]
---

# IGtol.GetLeaderAtIndex2

Gets information about the specified leader on this GTol.

## Signature

```csharp
System.Object GetLeaderAtIndex2(System.Int32 Index)
```

## Parameters

- `Index` (System.Int32): Index of the leader

## Return Value

Array (see Remarks)

## Remarks

A GTol can have a straight leader (1 segment) or a bent leader (2 segments), or it might have a perpendicular leader, which can have either 2 or 3 segments, depending on the situation. The returned array contains the point information to define the leader. It contains the x,y,z coordinates for each vertex in the leader. It can contain up to 12 doubles (4 sets of x,y,z values).

Examine the return value to determine the number of items in the leader coordinate information. The size of the array is either 6 (1 segments), 9 (2 segments), or 12 (3 segments).

## Availability

SOLIDWORKS 2004 SP2, Revision Number 12.2

## See Also

- `IGtol.GetLeaderCount`
- `IGtol.GetLeaderInfo`
- `IGtol.IGetLeaderAtIndex2`
- `IGtol.IGetLeaderInfo`
- `IGtol.SetLeader`
- `IGtol.GetLeaderSide`
- `IGtol.IGetLineAtIndex`
