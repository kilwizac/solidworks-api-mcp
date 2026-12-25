---
type: method
interface: ISldWorks
member: CopyDocument
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [core, documents, ui]
---

# ISldWorks.CopyDocument

Copies a document and optionally updates references to it.

## Signature

```csharp
System.Int32 CopyDocument(System.String SourceDoc, System.String DestDoc, System.Object FromChildren, System.Object ToChildren, System.Int32 Option)
```

## Parameters

- `SourceDoc` (System.String): Full path and filename of the document to copy
- `DestDoc` (System.String): Full path and filename of the document to which to copy SourceDoc
- `FromChildren` (System.Object): Array containing the full path and filenames of the child documents dependent on the document specified for SourceDoc
- `ToChildren` (System.Object): Array of strings containing the new full path and filenames of the child documents to which to copy the child documents specified for FromChildren
- `Option` (System.Int32): Copy options as defined by swMoveCopyOptions_e

## Return Value

Success or error code as defined by swMoveCopyError_e

## Remarks

There can be no documents open when using this method.

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.0

## Examples

- [Copy Document (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Copy_Document_Example_VB.htm)
- [Copy Document and Its Dependencies (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Copy_Document_and_Its_Dependencies_Example_VB.htm)
- [Copy Document and Its Dependencies (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Copy_Document_and_Its_Dependencies_Example_VBNET.htm)
- [Copy Document and Its Dependencies (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Copy_Document_and_Its_Dependencies_Example_CSharp.htm)

## See Also

- `ISldWorks.MoveDocument`
- `ISldWorks.ICopyDocument`
- `IModelDocExtension.SaveAs`
