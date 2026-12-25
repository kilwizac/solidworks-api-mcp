---
type: method
interface: IPropertyManagerPage2Handler9
member: OnSelectionboxListChanged
returns: void
docset: swpublished
deprecated: false
since_version: 2012 SP0
categories: [documents, selections]
---

# IPropertyManagerPage2Handler9.OnSelectionboxListChanged

Called when a user changes the selection list in a selection box on this PropertyManager page.

## Signature

```csharp
void OnSelectionboxListChanged(System.Int32 Id, System.Int32 Count)
```

## Parameters

- `Id` (System.Int32): ID of this selection box
- `Count` (System.Int32): Number of items in this selection box

## Remarks

This method is called when your application uses a selection method, such as IModelDocExtension::SelectByID2, just as if the selection was made interactively.

The method is called during the process of SOLIDWORKS selection. It is neither a pre-notification nor a post-notification. The add-in should not be taking any action that may affect the model or the selection list. The add-in should only be querying information, presumably about the state of selections to set up its own information correctly.

Regardless of how many items the user selects, this method is called only once per interactive box selection. In other words, if the user selects six faces using a box selection, this method is called only once.

## Availability

SOLIDWORKS 2012 SP0 and later

## Examples

- [IPropertyManagerPage2Handler9](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.swpublished~SolidWorks.Interop.swpublished.IPropertyManagerPage2Handler9.html)
