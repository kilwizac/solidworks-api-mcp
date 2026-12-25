---
type: method
interface: IModelDocExtension
member: IGetAttachments
returns: System.String
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [core, ui]
---

# IModelDocExtension.IGetAttachments

Gets the attachments for this document.

## Signature

```csharp
System.String IGetAttachments(System.Int32 NumAttachments, out System.Boolean LinkedArr)
```

## Parameters

- `NumAttachments` (System.Int32): Number of attachments for this document
- `LinkedArr` (System.Boolean):

  - in-process, unmanaged C++: Pointer to an array of VARIANT_BOOL values indicating if a document is linked or not

  - VBA, VB.NET, C#, and C++/CLI: Not supported
    See In-process Methods for details about this type of method.

## Return Value

- in-process, unmanaged C++: Pointer to an array of strings of the names of the attachments for this document

- VBA, VB.NET, C#, and C++/CLI: Not supported
  See In-process Methods for details about this type of method.

## Remarks

This method is supported by SOLIDWORKS 2005 and later.

Call IModelDocExtension::GetAttachmentCount before calling this method to determine the size of the array.

There is a one-to-one correspondence between the output arrays.

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## See Also

- `IModelDocExtension.GetAttachments`
- `IModelDocExtension.DeleteAttachment`
- `IModelDocExtension.InsertAttachment`
