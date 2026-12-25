---
type: method
interface: IPropertyManagerPage2Handler5
member: OnSelectionboxListChanged
returns: void
docset: swpublished
deprecated: true
since_version: 2008 SP0
categories: [selections]
---

# IPropertyManagerPage2Handler5.OnSelectionboxListChanged

Obsoleted. Superseded by IPropertyManagerPage2Handler6::OnSelectionboxListChanged.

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

SOLIDWORKS 2008 FCS, Revision Number 16.0
