---
type: method
interface: IAdvancedSelectionCriteria
member: AddItem
returns: System.Int32
docset: sldworksapi
deprecated: true
since_version: 2006 SP0
categories: [assemblies, selections]
---

# IAdvancedSelectionCriteria.AddItem

Obsolete. Superseded by IAdvancedSelectionCriteria::AddItem2.

## Signature

```csharp
System.Int32 AddItem(System.String Property, System.Int32 Condition, System.String Value, System.Boolean IsAnd)
```

## Parameters

- `Property` (System.String): Name of property
- `Condition` (System.Int32): Condition as defined in swAdvSelectType_e
- `Value` (System.String): Text of the value
- `IsAnd` (System.Boolean): True if all of the criteria in the advanced component selection list must be met, false if only this criteria in the advanced component selection list must be met

## Return Value

Index number of the newly added criteria in the advanced component selection list

## Availability

SOLIDWORKS 2006 FCS, Revision Number 14

## Examples

- [Use Advanced Component Selection (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Use_Advanced_Component_Selection_Example_VB.htm)
- [Use Advanced Component Selection (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Use_Advanced_Component_Selection_Example_VBNET.htm)
- [Use Advanced Component Selection (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Use_Advanced_Component_Selection_Example_CSharp.htm)
