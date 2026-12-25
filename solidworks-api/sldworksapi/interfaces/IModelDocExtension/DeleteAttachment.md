---
type: method
interface: IModelDocExtension
member: DeleteAttachment
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [core, ui]
---

# IModelDocExtension.DeleteAttachment

Deletes the specified file in the Attachments folder in the FeatureManager design tree.

## Signature

```csharp
System.Boolean DeleteAttachment(System.String FileName)
```

## Parameters

- `FileName` (System.String): Name of the file to delete from the Attachments folder in the FeatureManager design tree

## Return Value

True if the file is deleted, false if not

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## See Also

- `IModelDocExtension.GetAttachmentCount`
- `IModelDocExtension.GetAttachments`
- `IModelDocExtension.IGetAttachments`
- `IModelDocExtension.InsertAttachment`
