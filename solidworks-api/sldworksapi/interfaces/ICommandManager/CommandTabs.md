---
type: method
interface: ICommandManager
member: CommandTabs
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2008 SP0
categories: [ui]
---

# ICommandManager.CommandTabs

Gets all of the add-in CommandManager tabs for the specified document type.

## Signature

```csharp
System.Object CommandTabs(System.Int32 DocumentType)
```

## Parameters

- `DocumentType` (System.Int32): Document type as defined in swDocumentTypes_e

## Return Value

Array of CommandManager tabs

## Remarks

To activate and query native SOLIDWORKS CommandManager tabs, call IModelDocExtension::GetCommandTabs.

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0

## See Also

- `ICommandManager.IGetCommandTabs`
- `ICommandManager.GetCommandTab`
- `ICommandManager.AddCommandTab`
- `ICommandManager.RemoveCommandTab`
- `ICommandManager.GetCommandTabCount`
