---
type: property
interface: INote
member: LockPosition
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2012 SP0
categories: [dimensions]
readonly: false
---

# INote.LockPosition

Gets and sets whether to anchor this note.

## Signature

```csharp
System.Boolean LockPosition {get; set;}
```

## Return Value

True to anchor the note, false to not

## Availability

SOLIDWORKS 2012 FCS, Revision Number 20.0

## Examples

- [Anchor a Note (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Anchor_a_Note_Example_VB.htm)
- [Anchor a Note (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Anchor_a_Note_Example_VBNET.htm)
- [Anchor a Note (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Anchor_a_Note_Example_CSharp.htm)

## See Also

- `IAnnotation.SetPosition`
- `IAnnotation.GetPosition`
- `INote.GetAttachPos`
