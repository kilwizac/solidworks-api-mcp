---
type: method
interface: ISldWorks
member: ICopyDocument
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [core, documents, ui]
---

# ISldWorks.ICopyDocument

Copies a document and optionally updates references to it.

## Signature

```csharp
System.Int32 ICopyDocument(System.String SourceDoc, System.String DestDoc, System.Int32 ChildCount, ref System.String FromChildren, ref System.String ToChildren, System.Int32 Option)
```

## Parameters

- `SourceDoc` (System.String): Full path and filename of the document to copy
- `DestDoc` (System.String): Full path and filename of the document to which to copy SourceDoc
- `ChildCount` (System.Int32): Number of child documents for SourceDoc
- `FromChildren` (System.String): Array containing the full path and filenames of the child documents dependent on the document specified for SourceDoc
- `ToChildren` (System.String): Array of strings containing the new full path and filenames of the child documents to which to copy the child documents specified for FromChildren
- `Option` (System.Int32): Copy options as defined by swMoveCopyOptions_e

## Return Value

Success or error code as defined by swMoveCopyError_e

## Remarks

There can be no documents open when using this method.

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.0

## Examples

- [Copy Document (C++)](https://help.solidworks.com/2026/english/api/sldworksapi/Copy_Document_Example_CPlusPlus_COM.htm)

## See Also

- `ISldWorks.MoveDocument`
- `IModelDocExtension.SaveAs`
- `ISldWorks.CopyDocument`
