---
type: method
interface: IModelDoc2
member: SetBlockingState
returns: void
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [core, documents, ui]
---

# IModelDoc2.SetBlockingState

Sets the blocking state for the SOLIDWORKS menus.

## Signature

```csharp
void SetBlockingState(System.Int32 StateIn)
```

## Parameters

- `StateIn` (System.Int32): State as defined in swBlockingStates_e

## Remarks

Call IModelDoc2::ResetBlockingState to reset the state when the operations are completed.

IMPORTANT: There must be a corresponding call to IModelDoc2::ResetBlockingState for every call to IModelDoc2::SetBlockingState. It is not enough to call IModelDoc2::ResetBlockingState once at the end of a sequence of operations that have called IModelDoc2::SetBlockingState several times.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## Examples

- [Set Blocking State (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Set_Blocking_State_Example_VB.htm)

## See Also

- `IModelDoc2.GetBlockingState`
