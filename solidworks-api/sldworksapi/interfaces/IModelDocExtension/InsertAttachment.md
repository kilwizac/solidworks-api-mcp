---
type: method
interface: IModelDocExtension
member: InsertAttachment
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [core, ui]
---

# IModelDocExtension.InsertAttachment

Inserts a file as an Attachment to this document.

## Signature

```csharp
System.Boolean InsertAttachment(System.String FileName, System.Boolean Linked)
```

## Parameters

- `FileName` (System.String): Path and filename of file to insert as an Attachment to this document
- `Linked` (System.Boolean): True to link the document to the file, false to not

## Return Value

True if the file is inserted as an Attachment, false if not

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## See Also

- `IModelDocExtension.DeleteAttachment`
- `IModelDocExtension.GetAttachmentCount`
- `IModelDocExtension.GetAttachments`
- `IModelDocExtension.IGetAttachments`
