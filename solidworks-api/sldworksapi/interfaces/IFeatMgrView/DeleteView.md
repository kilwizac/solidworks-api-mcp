---
type: method
interface: IFeatMgrView
member: DeleteView
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [ui]
---

# IFeatMgrView.DeleteView

Removes this view from the FeatureManager design tree.

## Signature

```csharp
System.Boolean DeleteView()
```

## Return Value

True if the tab is deleted, false if not

## Remarks

Use this method to delete a tab created by IModelViewManager::AddControl.

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0

## See Also

- `IFeatMgrView.ActivateView`
- `IFeatMgrView.DeActivateView`
