---
type: method
interface: IModelDocExtension
member: GetAttachmentCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [core, ui]
---

# IModelDocExtension.GetAttachmentCount

Gets the number of attachments for this document.

## Signature

```csharp
System.Int32 GetAttachmentCount()
```

## Return Value

Number of Attachments for this document

## Remarks

This method is supported by SOLIDWORKS 2005 and later.

Call this method before calling IModelDocExtension::IGetAttachments to determine the size of the array for that method.

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## See Also

- `IModelDocExtension.DeleteAttachment`
- `IModelDocExtension.GetAttachments`
- `IModelDocExtension.InsertAttachment`
