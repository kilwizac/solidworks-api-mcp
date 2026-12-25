---
type: method
interface: INote
member: GetCompoundTextCount
returns: System.Int32
docset: sldworksapi
deprecated: true
since_version: 2007 SP0
categories: [dimensions]
---

# INote.GetCompoundTextCount

Obsolete for documents created in SOLIDWORKS 2016 and later. Gets the number of text items in a compound note.

## Signature

```csharp
System.Int32 GetCompoundTextCount()
```

## Return Value

Number of text items in a compound note

## Remarks

Use this method before using any of the following methods:
- INote::GetCompoundTextAtIndex
- INote::GetTextOffsetAtIndex and INote::IGetTextOffsetAtIndex
- INote::GetTextJustificationAtIndex

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0

## See Also

- `INote.AddText`
- `INote.BeginSketchEdit`
- `INote.EndSketchEdit`
- `INote.GetExtent`
- `INote.GetExtentAtIndex`
- `INote.GetSketch`
- `INote.GetTextJustificationAtIndex`
- `INote.GetTextOffsetAtIndex`
- `INote.IGetExtent`
- `INote.IGetExtentAtIndex`
- `INote.IGetSketch`
- `INote.IsCompoundNote`
- `INote.SetTextJustificationAtIndex`
- `INote.SetTextOffsetAtIndex`
- `INote.SetTextPoint`
- `INote.SetZeroLengthLeader`
- `INote.GetHeightAtIndex`
