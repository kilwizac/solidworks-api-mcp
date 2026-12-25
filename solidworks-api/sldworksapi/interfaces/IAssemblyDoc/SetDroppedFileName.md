---
type: method
interface: IAssemblyDoc
member: SetDroppedFileName
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [assemblies, core, file-io, ui]
---

# IAssemblyDoc.SetDroppedFileName

Sets the new file name for a recently dropped file.

## Signature

```csharp
System.Boolean SetDroppedFileName(System.String FileName)
```

## Parameters

- `FileName` (System.String): Name of the file to use for the rest of the drop process

## Return Value

True if name is set, false if not

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IAssemblyDoc.GetDroppedAtEntity`
- `IAssemblyDoc.SetDroppedFileConfigName`
- `IAssemblyDoc.SetDroppedFileFeatureName`
- `DAssemblyDocEvents_FileDropPreNotifyEventHandler`
- `IPartDoc.SetDroppedFileName`
