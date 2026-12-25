---
type: method
interface: ICommandManager
member: GetCommandTabCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2008 SP0
categories: [ui]
---

# ICommandManager.GetCommandTabCount

Gets the number of tabs on the CommandManager for the specified document type.

## Signature

```csharp
System.Int32 GetCommandTabCount(System.Int32 DocumentType)
```

## Parameters

- `DocumentType` (System.Int32): Document type as defined in swDocumentTypes_e

## Return Value

Number of tabs on the CommandManager

## Remarks

Call this method before ICommandManager::IGetCommandTabs to get the size of the array for that method.

All CommandManager tabs are returned. Some CommandManager tabs may not be active or visible.

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0

## See Also

- `ICommandManager.AddCommandTab`
- `ICommandManager.CommandTabs`
- `ICommandManager.GetCommandTab`
- `ICommandManager.RemoveCommandTab`
