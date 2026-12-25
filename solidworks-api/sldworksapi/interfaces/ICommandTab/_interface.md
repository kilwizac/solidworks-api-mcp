---
type: interface
interface: ICommandTab
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [ui]
---

# ICommandTab

Allows add-in applications to create tabs and add them to the CommandManager. The add-in application must create and clean up its own tabs.

## Remarks

Your add-in must check to see if the tab already exists. If the tab already exists, then you should use that tab instead of creating a new tab. If your add-in does not check for an existing tab, then SOLIDWORKS will create a new tab each time it starts up.

Users can add buttons to and remove buttons from your CommandManager tab. However, if your add-in removes the CommandManager tab upon exiting SOLIDWORKS, then any customizations made by users will be lost.

## Examples

- [Create CommandManager Tab and Tab Boxes (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_CommandManager_Tab_and_Tab_Boxes_Example_VB.NET.htm)

## See Also

- `ICommandTabBox`

## Accessors

- `ICommandManager.AddCommandTab`
- `ICommandManager.CommandTabs`
- `ICommandManager.GetCommandTab`
- `ICommandManager.IGetCommandTabs`
- `IModelDocExtension.GetCommandTabs`
