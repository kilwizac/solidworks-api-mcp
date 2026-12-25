---
type: method
interface: IAssemblyDoc
member: GetDroppedAtEntity
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2001 SP0
categories: [assemblies, core, ui]
---

# IAssemblyDoc.GetDroppedAtEntity

Gets a pointer to the entity where a file is dropped into this assembly.

## Signature

```csharp
System.Object GetDroppedAtEntity()
```

## Return Value

Object for the entity

## Remarks

Use this method in the handler for the FileDropNotify event.

## Availability

SOLIDWORKS 2001 FCS, Revision Number 9.0

## See Also

- `IAssemblyDoc.SetDroppedFileConfigName`
- `IAssemblyDoc.SetDroppedFileName`
