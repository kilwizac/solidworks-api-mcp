---
type: property
interface: INote
member: IsBendLineNote
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2006 SP0
categories: [dimensions]
readonly: true
---

# INote.IsBendLineNote

Gets whether this note is a bendline note.

## Signature

```csharp
System.Boolean IsBendLineNote {get;}
```

## Return Value

True if note is a bendline note, false if not

## Availability

SOLIDWORKS 2006 FCS, Revision Number 14.0

## Examples

- [Merge and Unmerge Bend Tags (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Merge_and_Unmerge_Bend_Tags_Example_CSharp.htm)
- [Merge and Unmerge Bend Tags (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Merge_and_Unmerge_Bend_Tags_Example_VBNET.htm)
- [Merge and Unmerge Bend Tags (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Merge_and_Unmerge_Bend_Tags_Example_VB.htm)

## See Also

- `INote.GetBendLineValues`
- `IView.MergeBendTags`
