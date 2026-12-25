---
type: method
interface: IAssemblyDoc
member: SetDroppedFileConfigName
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 1999 SP3
categories: [assemblies, core, file-io, ui]
---

# IAssemblyDoc.SetDroppedFileConfigName

Sets the configuration name for the recently dropped file.

## Signature

```csharp
System.Boolean SetDroppedFileConfigName(System.String ConfigName)
```

## Parameters

- `ConfigName` (System.String): Name of the configuration to set

## Return Value

True if the name is successfully set, false if not

## Remarks

If the configuration name is set in response to the FileDropNotify event, SOLIDWORKS does not display the dialog for the selected configuration names when a file is dropped in an assembly.

## Availability

SOLIDWORKS 99 SP03, datecode 1999271

## See Also

- `IAssemblyDoc.SetDroppedFileName`
- `IAssemblyDoc.GetDroppedAtEntity`
