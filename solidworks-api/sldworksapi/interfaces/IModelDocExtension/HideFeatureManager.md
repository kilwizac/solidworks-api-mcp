---
type: method
interface: IModelDocExtension
member: HideFeatureManager
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2011 SP0
categories: [core, features, ui]
---

# IModelDocExtension.HideFeatureManager

Hides or shows the Manager Pane.

## Signature

```csharp
System.Boolean HideFeatureManager(System.Boolean Hide)
```

## Parameters

- `Hide` (System.Boolean): True to hide the Manager Pane, false to not

## Return Value

True if successful, false if not

## Remarks

The FeatureManager design tree, PropertyManager, ConfigurationManager, DimXpertManager, DisplayManager, and custum tabs reside in the Manager Pane.

## Availability

SOLIDWORKS 2011 FCS, Revision Number 19.0

## Examples

- [Hide the FeatureManager Design Tree (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Hide_the_FeatureManager_Example_VB.htm)
- [Hide the FeatureManager Design Tree (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Hide_the_FeatureManager_Example_VBNET.htm)
- [Hide the FeatureManager Design Tree (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Hide_the_FeatureManager_Example_CSharp.htm)
- [Change Active Tab in Manager Pane (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Change_Active_Tab_in_Manager_Pane_Example_CSharp.htm)
- [Change Active Tab in Manager Pane (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Change_Active_Tab_in_Manager_Pane_Example_VBNET.htm)
- [Change Active Tab in Manager Pane (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Change_Active_Tab_in_Manager_Pane_Example_VB.htm)

## See Also

- `IModelDocExtension.FeatureManagerFilterString`
- `IModelViewManager.FeatureManagerTabsVisible`
