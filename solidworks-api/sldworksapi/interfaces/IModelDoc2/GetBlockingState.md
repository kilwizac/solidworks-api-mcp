---
type: method
interface: IModelDoc2
member: GetBlockingState
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [core, documents, ui]
---

# IModelDoc2.GetBlockingState

Gets the current value of the SOLIDWORKS blocking state, within the range of values accessible by IModelDoc2::SetBlockingState.

## Signature

```csharp
System.Int32 GetBlockingState()
```

## Return Value

State as defined by swBlockingStates_e

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## Examples

- [Get Blocking State (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Blocking_State_Example_VB.htm)
- [Set Blocking State (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Set_Blocking_State_Example_VB.htm)

## See Also

- `IModelDoc2.ResetBlockingState`
