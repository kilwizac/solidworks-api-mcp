---
type: method
interface: INote
member: GetLeaderNumPointsAt
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2015 SP0
categories: [dimensions]
---

# INote.GetLeaderNumPointsAt

Gets the number of points in the specified leader of this note.

## Signature

```csharp
System.Int32 GetLeaderNumPointsAt(System.Int32 Index)
```

## Parameters

- `Index` (System.Int32): Index of leader on this note

## Return Value

Number of points in the leader

## Remarks

Use INote::GetLeaderCount to see how many leaders are on the note.

## Availability

SOLIDWORKS 2015 FCS, Revision Number 23.0

## See Also

- `INote.GetLeaderAtIndex`
- `INote.GetLeaderInfo`
- `INote.SetZeroLengthLeader`
- `INote.HasExtraLeader`
- `INote.IsAttached`
