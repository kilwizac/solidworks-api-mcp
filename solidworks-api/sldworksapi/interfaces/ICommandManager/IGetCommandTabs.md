---
type: method
interface: ICommandManager
member: IGetCommandTabs
returns: CommandTab
docset: sldworksapi
deprecated: false
since_version: 2008 SP0
categories: [ui]
---

# ICommandManager.IGetCommandTabs

Gets the CommandManager tabs for the specified document type.

## Signature

```csharp
CommandTab IGetCommandTabs(System.Int32 DocumentType, System.Int32 CommandTabCount)
```

## Parameters

- `DocumentType` (System.Int32): Document type as defined in swDocumentTypes_e
- `CommandTabCount` (System.Int32): Number of CommandManager tabs for DocumentType

## Return Value

- in-process, unmanaged C++: Pointer to an array of CommandManager tabs

- VBA, VB.NET, C#, and C++/CLI: Not supported
  See In-process Methods for details about this type of method.

## Remarks

Before calling this method, call ICommandManager::GetCommandTabCount to get the size of the array for this method.

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0

## See Also

- `ICommandManager.AddCommandTab`
- `ICommandManager.CommandTabs`
- `ICommandManager.GetCommandTab`
- `ICommandManager.RemoveCommandTab`
