---
type: property
interface: IModelDocExtension
member: ActiveCommandTab
returns: System.String
docset: sldworksapi
deprecated: false
since_version: 2014 SP0
categories: [core, ui]
readonly: false
---

# IModelDocExtension.ActiveCommandTab

Gets and sets the active SOLIDWORKS CommandManager tab.

## Signature

```csharp
System.String ActiveCommandTab {get; set;}
```

## Return Value

Active tab name

## Availability

SOLIDWORKS 2014 FCS, Revision Number 22.0

## Examples

- [Activate SOLIDWORKS CommandManager Tab (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Activate_SOLIDWORKS_CommandManager_Tab_Example_VB.htm)
- [Activate SOLIDWORKS CommandManager Tab (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Activate_SOLIDWORKS_CommandManager_Tab_Example_VBNET.htm)
- [Activate SOLIDWORKS CommandManager Tab (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Activate_SOLIDWORKS_CommandManager_Tab_Example_CSharp.htm)

## See Also

- `IModelDocExtension.GetCommandTabs`
- `IModelDocExtension.ActiveCommandTabIndex`
- `IModelDocExtension.CommandTabVisible`
