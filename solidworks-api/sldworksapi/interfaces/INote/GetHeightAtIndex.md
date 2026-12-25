---
type: method
interface: INote
member: GetHeightAtIndex
returns: System.Double
docset: sldworksapi
deprecated: true
since_version: unknown
categories: [dimensions]
---

# INote.GetHeightAtIndex

Obsolete for documents created in SOLIDWORKS 2016 and later. Gets the specified text item's height in a compound note.

## Signature

```csharp
System.Double GetHeightAtIndex(System.Int32 Index)
```

## Parameters

- `Index` (System.Int32): Index position of the text

## Return Value

Text height

## Remarks

Because a compound note can have multiple pieces of text, many of the compound note methods require you to specify the index value of the desired text. For example, the first piece of text added to the compound note using INote::AddText has an index number of 1, the second text added has index number of 2, and so on.

If you use this method on a standard note (not a compound note), then the index value must be set to 1.

To set the specified text's height, use IAnnotation::SetTextFormat or IAnnotation::ISetTextFormat.

## Examples

- [Create Compound Note (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Compound_Note_Example_VB.htm)

## See Also

- `INote.AddText`
- `INote.BeginSketchEdit`
- `INote.EndSketchEdit`
- `INote.GetCompoundTextAtIndex`
- `INote.GetCompoundTextCount`
- `INote.GetExtent`
- `INote.GetExtentAtIndex`
- `INote.GetSketch`
- `INote.IGetExtent`
- `INote.IGetExtentAtIndex`
- `INote.IGetSketch`
- `INote.IsCompoundNote`
- `INote.SetTextAtIndex`
- `INote.SetTextJustificationAtIndex`
- `INote.SetTextOffsetAtIndex`
- `INote.SetTextPoint`
- `INote.SetZeroLengthLeader`
- `INote.SetHeightInPoints`
- `INote.SetHeight`
- `INote.GetHeightInPoints`
- `INote.GetHeight`
