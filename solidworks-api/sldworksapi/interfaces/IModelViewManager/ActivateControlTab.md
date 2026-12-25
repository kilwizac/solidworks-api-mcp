---
type: method
interface: IModelViewManager
member: ActivateControlTab
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [ui]
---

# IModelViewManager.ActivateControlTab

Selects a control tab on the model view to be the active tab.

## Signature

```csharp
System.Boolean ActivateControlTab(System.String Name)
```

## Parameters

- `Name` (System.String): Name of control tab

## Return Value

True if the selected control tab is active, false if not

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0

## Examples

- [Add ActiveX Tabs to Model View (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_ActiveX_Tabs_to_Model_View_Example_CSharp.htm)
- [Add ActiveX Tabs to Model View (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_ActiveX_Tabs_to_Model_View_Example_VBNET.htm)
- [Add ActiveX Tabs to Model View (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_ActiveX_Tabs_to_Model_View_Example_VB.htm)

## See Also

- `IModelViewManager.ActivateModelTab`
- `IModelViewManager.AddControl3`
- `IModelViewManager.DeleteControlTab`
- `IModelViewManager.GetControl`
- `IModelViewManager.IGetControl`
- `IModelViewManager.IsControlTabActive`
- `IModelViewManager.IsModelTabActive`
