---
type: property
interface: IModelDocExtension
member: CommandTabVisible
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2014 SP0
categories: [core, ui]
readonly: false
---

# IModelDocExtension.CommandTabVisible

Gets and sets the visibility of the specified SOLIDWORKS CommandManager tab.

## Signature

```csharp
System.Boolean CommandTabVisible(System.Int32 TabIndex) {get; set;}
```

## Parameters

- `TabIndex` (System.Int32): Index of the tab for which to get or set visibility

## Return Value

True to make the tab visible, false to not

## Availability

SOLIDWORKS 2014 FCS, Revision Number 22.0

## Examples

- [Activate SOLIDWORKS CommandManager Tab (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Activate_SOLIDWORKS_CommandManager_Tab_Example_VB.htm)
- [Activate SOLIDWORKS CommandManager Tab (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Activate_SOLIDWORKS_CommandManager_Tab_Example_VBNET.htm)
- [Activate SOLIDWORKS CommandManager Tab (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Activate_SOLIDWORKS_CommandManager_Tab_Example_CSharp.htm)

## See Also

- `IModelDocExtension.ActiveCommandTab`
- `IModelDocExtension.ActiveCommandTabIndex`
- `IModelDocExtension.GetCommandTabs`
