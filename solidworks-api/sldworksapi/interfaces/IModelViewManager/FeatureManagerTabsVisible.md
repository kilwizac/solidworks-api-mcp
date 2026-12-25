---
type: property
interface: IModelViewManager
member: FeatureManagerTabsVisible
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2017 SP0
categories: [features, ui]
readonly: false
---

# IModelViewManager.FeatureManagerTabsVisible

Gets or sets whether all of the tabs in the Manager Pane are visible.

## Signature

```csharp
System.Boolean FeatureManagerTabsVisible {get; set;}
```

## Return Value

True if all of the tabs in the Manager Pane are visible, false if none of the tabs in the Manager Pane are visible

## Availability

SOLIDWORKS 2017 FCS, Revision Number 25.0

## See Also

- `IModelDocExtension.HideFeatureManager`
- `IModelViewManager.GetConfigurationManagerTabIndex`
- `IModelViewManager.GetDimXpertManagerTabIndex`
- `IModelViewManager.GetDisplayManagerTabIndex`
- `IModelViewManager.GetFeatureManagerTabs`
- `IModelViewManager.GetFeatureManagerTreeTabIndex`
- `IModelViewManager.GetPropertyManagerTabIndex`
- `IModelViewManager.ActiveFeatureManagerTabIndex`
