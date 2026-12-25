---
type: method
interface: IAdvancedSelectionCriteria
member: GetItem
returns: System.Int32
docset: sldworksapi
deprecated: true
since_version: 2006 SP0
categories: [assemblies, selections]
---

# IAdvancedSelectionCriteria.GetItem

Obsolete. Superseded by IAdvancedSelectionCriteria::GetItem2.

## Signature

```csharp
System.Int32 GetItem(System.Int32 Index, out System.String Property, out System.Int32 Condition, out System.String Value, out System.Boolean IsAnd)
```

## Parameters

- `Index` (System.Int32): Index number of the criteria in the advanced component selection list
- `Property` (System.String): Name of property
- `Condition` (System.Int32): Condition as defined in swAdvSelectType_e
- `Value` (System.String): Text of the value
- `IsAnd` (System.Boolean): True if all of the criteria in the advanced component selection list must be met, false if only this criteria in the advanced component selection list must be met

## Return Value

Value of the Index argument or -1 if criteria specified by Index not found

## Remarks

Call IAdvancedSelectionCriteria::GetItemCount to get a valid value for Index before calling this method.

## Availability

SOLIDWORKS 2006 FCS, Revision Number 14

## Examples

- [Use Advanced Component Selection (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Use_Advanced_Component_Selection_Example_VB.htm)
- [Use Advanced Component Selection (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Use_Advanced_Component_Selection_Example_VBNET.htm)
- [Use Advanced Component Selection (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Use_Advanced_Component_Selection_Example_CSharp.htm)
