---
type: method
interface: IPartDoc
member: SetDroppedFileName
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [core, file-io, parts, ui]
---

# IPartDoc.SetDroppedFileName

Sets the filename for a recently dropped file.

## Signature

```csharp
System.Boolean SetDroppedFileName(System.String FileName)
```

## Parameters

- `FileName` (System.String): Name of the file to use for the rest of the drop process

## Return Value

True if name is set, false if not

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0

## See Also

- `IAssemblyDoc.SetDroppedFileName`
- `DPartDocEvents_FileDropPreNotifyEventHandler`
