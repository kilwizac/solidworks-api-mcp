---
type: method
interface: IModelViewManager
member: GetConfigurationManagerTabIndex
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2017 SP0
categories: [ui]
---

# IModelViewManager.GetConfigurationManagerTabIndex

Gets the index of the ConfigurationManager tab in the Manager Pane.

## Signature

```csharp
System.Int32 GetConfigurationManagerTabIndex()
```

## Return Value

2 if in the Manager Pane; -1 if not

## Availability

SOLIDWORKS 2017 FCS, Revision Number 25.0

## Examples

- [Change Active Tab in Manager Pane (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Change_Active_Tab_in_Manager_Pane_Example_CSharp.htm)
- [Change Active Tab in Manager Pane (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Change_Active_Tab_in_Manager_Pane_Example_VBNET.htm)
- [Change Active Tab in Manager Pane (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Change_Active_Tab_in_Manager_Pane_Example_VB.htm)

## See Also

- `IModelViewManager.GetDimXpertManagerTabIndex`
- `IModelViewManager.GetDisplayManagerTabIndex`
- `IModelViewManager.GetFeatureManagerTabs`
- `IModelViewManager.GetFeatureManagerTreeTabIndex`
- `IModelViewManager.GetPropertyManagerTabIndex`
- `IModelViewManager.ActiveFeatureManagerTabIndex`
- `IModelViewManager.FeatureManagerTabsVisible`
