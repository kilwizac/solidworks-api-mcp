---
type: method
interface: IModelDocExtension
member: GetCommandTabs
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2014 SP0
categories: [core, ui]
---

# IModelDocExtension.GetCommandTabs

Gets all of the SOLIDWORKS CommandManager tab names in this document.

## Signature

```csharp
System.Object GetCommandTabs()
```

## Return Value

Array of CommandManager tab names

## Remarks

To activate and query the add-in CommandManager tabs, call ICommandManager::CommandTabs.

## Availability

SOLIDWORKS 2014 FCS, Revision Number 22.0

## Examples

- [Activate SOLIDWORKS CommandManager Tab (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Activate_SOLIDWORKS_CommandManager_Tab_Example_VB.htm)
- [Activate SOLIDWORKS CommandManager Tab (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Activate_SOLIDWORKS_CommandManager_Tab_Example_VBNET.htm)
- [Activate SOLIDWORKS CommandManager Tab (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Activate_SOLIDWORKS_CommandManager_Tab_Example_CSharp.htm)

## See Also

- `ICommandManager.GetCommandTab`
- `ICommandManager.IGetCommandTabs`
- `ICommandManager.GetCommandTabCount`
- `IModelDocExtension.ActiveCommandTab`
- `IModelDocExtension.ActiveCommandTabIndex`
- `IModelDocExtension.CommandTabVisible`
