---
type: method
interface: ICommandManager
member: GetCommandTab
returns: CommandTab
docset: sldworksapi
deprecated: false
since_version: 2008 SP0
categories: [ui]
---

# ICommandManager.GetCommandTab

Gets the specified CommandManager tab for the specified document type.

## Signature

```csharp
CommandTab GetCommandTab(System.Int32 DocumentType, System.String TabName)
```

## Parameters

- `DocumentType` (System.Int32): Document type as defined in swDocumentTypes_e
- `TabName` (System.String): Name of CommandManager tab

## Return Value

CommandManager tab

## Remarks

The names of CommandManager tabs are not unique. If multiple CommandManager tabs exists with the same name for the specified document type, then the first matching tab is returned. If no tabs match the specified name for the specified document type, then NULL is returned.

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0

## Examples

- [Create CommandManager Tab and Tab Boxes (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_CommandManager_Tab_and_Tab_Boxes_Example_VB.NET.htm)

## See Also

- `ICommandManager.AddCommandTab`
- `ICommandManager.CommandTabs`
- `ICommandManager.GetCommandTabCount`
- `ICommandManager.IGetCommandTabs`
- `ICommandManager.RemoveCommandTab`
