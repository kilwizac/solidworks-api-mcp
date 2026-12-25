---
type: property
interface: IModelViewManager
member: ActiveFeatureManagerTabIndex
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2017 SP0
categories: [features, ui]
readonly: false
---

# IModelViewManager.ActiveFeatureManagerTabIndex

Gets or sets the index of the active tab in the Manager Pane.

## Signature

```csharp
System.Int32 ActiveFeatureManagerTabIndex {get; set;}
```

## Return Value

Index of the active tab in the Manager Pane

## Availability

SOLIDWORKS 2017 FCS, Revision Number 25.0

## Examples

- [Change Active Tab in Manager Pane (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Change_Active_Tab_in_Manager_Pane_Example_CSharp.htm)
- [Change Active Tab in Manager Pane (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Change_Active_Tab_in_Manager_Pane_Example_VBNET.htm)
- [Change Active Tab in Manager Pane (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Change_Active_Tab_in_Manager_Pane_Example_VB.htm)

## See Also

- `IModelViewManager.FeatureManagerTabsVisible`
- `IModelViewManager.GetConfigurationManagerTabIndex`
- `IModelViewManager.GetDimXpertManagerTabIndex`
- `IModelViewManager.GetDisplayManagerTabIndex`
- `IModelViewManager.GetFeatureManagerTabs`
- `IModelViewManager.GetFeatureManagerTreeTabIndex`
- `IModelViewManager.GetPropertyManagerTabIndex`
- `DAssemblyDocEvents_FeatureManagerTabActivatedNotifyEventHandler`
- `DAssemblyDocEvents_FeatureManagerTabActivatedPreNotifyEventHandler`
- `DDrawingDocEvents_FeatureManagerTabActivatedNotifyEventHandler`
- `DDrawingDocEvents_FeatureManagerTabActivatedPreNotifyEventHandler`
- `DPartDocEvents_FeatureManagerTabActivatedNotifyEventHandler`
- `DPartDocEvents_FeatureManagerTabActivatedPreNotifyEventHandler`
