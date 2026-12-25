---
type: method
interface: INote
member: SetZeroLengthLeader
returns: System.Boolean
docset: sldworksapi
deprecated: true
since_version: unknown
categories: [dimensions]
---

# INote.SetZeroLengthLeader

Obsolete for documents created in SOLIDWORKS 2016 and later. Sets a 0-length leader for a compound note.

## Signature

```csharp
System.Boolean SetZeroLengthLeader(System.Boolean Flag)
```

## Parameters

- `Flag` (System.Boolean): True for compound note object to have no leaderline and be attached to an object, false to display leaderline

## Return Value

Previous state for this compound note; True if the previous state was a 0-length leaderline, false if the previous state was to display the leaderline

## Remarks

The note is still attached to an object, such as an edge. It also returns the previous state for this compound note.

## See Also

- `INote.AddText`
- `INote.BeginSketchEdit`
- `INote.EndSketchEdit`
- `INote.GetCompoundTextAtIndex`
- `INote.GetCompoundTextCount`
- `INote.GetExtent`
- `INote.GetExtentAtIndex`
- `INote.GetLeaderAtIndex`
- `INote.GetLeaderCount`
- `INote.GetLeaderInfo`
- `INote.GetSketch`
- `INote.GetHeightAtIndex`
- `INote.GetTextJustificationAtIndex`
- `INote.GetTextOffsetAtIndex`
- `INote.HasExtraLeader`
- `INote.IGetExtent`
- `INote.IGetExtentAtIndex`
- `INote.IGetLeaderAtIndex`
- `INote.IGetLeaderInfo`
- `INote.IGetSketch`
- `INote.IGetTextOffsetAtIndex`
- `INote.IsCompoundNote`
- `INote.SetTextJustificationAtIndex`
- `INote.SetTextOffsetAtIndex`
- `INote.SetTextPoint`
- `INote.GetLeaderNumPointsAt`
