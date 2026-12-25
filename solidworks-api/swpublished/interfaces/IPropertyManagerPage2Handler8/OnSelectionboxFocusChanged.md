---
type: method
interface: IPropertyManagerPage2Handler8
member: OnSelectionboxFocusChanged
returns: void
docset: swpublished
deprecated: true
since_version: 2011 SP0
categories: [selections]
---

# IPropertyManagerPage2Handler8.OnSelectionboxFocusChanged

Obsolete. Superseded by IPropertyManagerPage2Handler9::OnSelectionboxFocusChanged.

## Signature

```csharp
void OnSelectionboxFocusChanged(System.Int32 Id)
```

## Parameters

- `Id` (System.Int32): ID of this selection box with focus

## Remarks

A PropertyManager page often has more than one selection list. The focus is always on the active selection list. When the focus changes to another selection list, this subroutine is called. If there is only one selection list on the page, then the focus never leaves it, and this subroutine is never called.

## Availability

SOLIDWORKS 2011 FCS, Revision Number 19.0
