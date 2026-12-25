---
type: method
interface: IModelViewManager
member: DeleteControlTab
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [ui]
---

# IModelViewManager.DeleteControlTab

Deletes the specified control tab.

## Signature

```csharp
System.Boolean DeleteControlTab(System.String Name)
```

## Parameters

- `Name` (System.String): Name of control tab

## Return Value

True if control tab is deleted, false if not

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0

## See Also

- `IModelViewManager.ActivateControlTab`
- `IModelViewManager.ActivateModelTab`
- `IModelViewManager.GetControl`
- `IModelViewManager.IGetControl`
- `IModelViewManager.IsControlTabActive`
- `IModelViewManager.IsModelTabActive`
