---
type: method
interface: IPropertyManagerPage2Handler9
member: OnSelectionboxFocusChanged
returns: void
docset: swpublished
deprecated: false
since_version: 2012 SP0
categories: [documents, selections]
---

# IPropertyManagerPage2Handler9.OnSelectionboxFocusChanged

Indicates that the active selection list box has changed.

## Signature

```csharp
void OnSelectionboxFocusChanged(System.Int32 Id)
```

## Parameters

- `Id` (System.Int32): ID of this selection box with focus

## Remarks

A PropertyManager page often has more than one selection list. The focus is always on the active selection list. When the focus changes to another selection list, this method is called. If there is only one selection list on the page, then the focus never leaves it and this method is never called.

## Availability

SOLIDWORKS 2012 SP0 and later

## Examples

- [IPropertyManagerPage2Handler9](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.swpublished~SolidWorks.Interop.swpublished.IPropertyManagerPage2Handler9.html)
