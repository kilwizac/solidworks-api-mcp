---
type: method
interface: IModelDoc2
member: ResetBlockingState
returns: void
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [core, documents, ui]
---

# IModelDoc2.ResetBlockingState

Resets the blocking state for the SOLIDWORKS menus.

## Signature

```csharp
void ResetBlockingState()
```

## Remarks

Call this method after calling IModelDoc2::SetBlockingState to set the SOLIDWORKS menus back to their previous state.

NOTE: You must call this method every time you call IModelDoc2::SetBlockingState. It is not enough to call this method once at the end of a sequence of operations that have called IModelDoc2::SetBlockingState several times.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## Examples

- [Set Blocking State (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Set_Blocking_State_Example_VB.htm)
