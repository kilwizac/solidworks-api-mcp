---
type: method
interface: IPropertyManagerPage2Handler9
member: OnTabClicked
returns: System.Boolean
docset: swpublished
deprecated: false
since_version: 2012 SP0
categories: [documents]
---

# IPropertyManagerPage2Handler9.OnTabClicked

Called when a user clicks a tab on a multi-tab PropertyManager page.

## Signature

```csharp
System.Boolean OnTabClicked(System.Int32 Id)
```

## Parameters

- `Id` (System.Int32): ID of the clicked tab (see Remarks)

## Return Value

True if the tab clicked is processed, false if not

## Remarks

The value of Id is the ID that was specified when the tab was created by IPropertyManagerPage2::AddTab.

When a user clicks a tab, control is passed to the add-in via this method. The add-in is expected to show or hide groups and controls intended to be visible or hidden on that tab.

Your add-in is responsible for showing and hiding the controls on a tab to simulate moving between tabs, making it look like the tab is a container for the controls. However, tabs are not containers for the groups or controls. Tabs are controls that are displayed in a certain way, making them look like control containers.

## Availability

SOLIDWORKS 2012 SP0 and later

## Examples

- [IPropertyManagerPage2Handler9](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.swpublished~SolidWorks.Interop.swpublished.IPropertyManagerPage2Handler9.html)
